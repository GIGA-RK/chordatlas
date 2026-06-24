const resultBody=document.getElementById('resultBody'), currentChordLabel=document.getElementById('currentChordLabel'), currentChordMeta=document.getElementById('currentChordMeta'), capoIndicator=document.getElementById('capoIndicator'), modeLabel=document.getElementById('modeLabel'), overlay=document.getElementById('overlay'), sheetOverlay=document.getElementById('sheetOverlay'), pickerSheet=document.getElementById('pickerSheet'), songSheet=document.getElementById('songSheet'), desktopSelector=document.getElementById('desktopSelector'), openPickerBtn=document.getElementById('openPickerBtn'), openSongSheetBtn=document.getElementById('openSongSheetBtn'), fabOpenBtn=document.getElementById('fabOpenBtn'), fabSongBtn=document.getElementById('fabSongBtn'), resetBtnTop=document.getElementById('resetBtnTop'), sortSelect=document.getElementById('sortSelect'), jsonFileInput=document.getElementById('jsonFileInput');
function selectorMarkup(prefix,includeClose){return `<div class="sheet-head"><div><div class="sheet-title" id="pickerSheetTitle${prefix}">コード選択</div><div class="sheet-subtitle" id="pickerSheetSub${prefix}">実音で検索し、カポ時は自動でフォームに変換します。</div></div>${includeClose?'<button class="sheet-close" id="closePickerBtnInner" type="button" aria-label="Close">×</button>':''}</div><div class="controls-scroll" id="controlsScroll${prefix}"><section class="section"><p class="section-label">実音ルート</p><div class="note-grid" id="rootGrid${prefix}"></div></section><section class="section"><p class="section-label">コード種類</p><div class="quality-grid" id="qualityGrid${prefix}"></div></section><section class="section"><p class="section-label">実音ベース</p><div class="slash-row" id="bassGrid${prefix}"></div></section><section class="section"><p class="section-label">カポ</p><div class="capo-grid" id="capoGrid${prefix}"></div></section><div class="action-row"><button class="action-btn action-secondary" id="resetBtn${prefix}" type="button">リセット</button></div></div>`}
function songSheetMarkup(){return `<div class="sheet-head"><div><div class="sheet-title">楽譜</div><div class="sheet-subtitle">図付き譜面エリア / JSON保存・読込対応</div></div><button class="sheet-close" id="closeSongSheetBtn" type="button" aria-label="Close">×</button></div><div class="controls-scroll" id="songSheetScroll"><div class="sheet-kpi"><span class="meta-pill" id="sheetCountPill">コード数 0</span><span class="meta-pill" id="sheetCapoPill">Capo 0</span></div><div class="sheet-actions"><button class="action-btn action-primary" id="saveJsonBtn" type="button">JSON保存</button><button class="action-btn action-secondary" id="loadJsonBtn" type="button">JSON読込</button><button class="action-btn action-secondary" id="clearSheetBtn" type="button">楽譜クリア</button></div><section class="section" style="margin-top:12px"><p class="section-label">進行</p><div id="songGridWrap"></div></section></div>`}
pickerSheet.innerHTML=selectorMarkup('',true); desktopSelector.innerHTML=selectorMarkup('Desktop',false); songSheet.innerHTML=songSheetMarkup();
const rootGrids=[document.getElementById('rootGrid'),document.getElementById('rootGridDesktop')], qualityGrids=[document.getElementById('qualityGrid'),document.getElementById('qualityGridDesktop')], bassGrids=[document.getElementById('bassGrid'),document.getElementById('bassGridDesktop')], capoGrids=[document.getElementById('capoGrid'),document.getElementById('capoGridDesktop')];
document.getElementById('closePickerBtnInner').addEventListener('click',closePicker); document.getElementById('resetBtn').addEventListener('click',resetAll); document.getElementById('resetBtnDesktop').addEventListener('click',resetAll); document.getElementById('closeSongSheetBtn').addEventListener('click',closeSongSheet); document.getElementById('saveJsonBtn').addEventListener('click',saveSheetAsJson); document.getElementById('loadJsonBtn').addEventListener('click',()=>jsonFileInput.click()); document.getElementById('clearSheetBtn').addEventListener('click',clearSheet); jsonFileInput.addEventListener('change',handleJsonLoad);
function isMobile(){return window.matchMedia('(max-width:640px)').matches}

function openPickerWithNewMode(){
  editingSheetItemId = null;
  updatePickerTitle();
  openPicker();
}
function openPicker(){overlay.classList.add('open'); pickerSheet.classList.add('open'); pickerSheet.setAttribute('aria-hidden','false')}
function closePicker(){overlay.classList.remove('open'); pickerSheet.classList.remove('open'); pickerSheet.setAttribute('aria-hidden','true'); editingSheetItemId = null; updatePickerTitle(); renderResults(); renderSheet();}
function openSongSheet(){sheetOverlay.classList.add('open'); songSheet.classList.add('open'); songSheet.setAttribute('aria-hidden','false')}
function closeSongSheet(){sheetOverlay.classList.remove('open'); songSheet.classList.remove('open'); songSheet.setAttribute('aria-hidden','true')}

function updatePickerTitle(){
  const titleEl = document.getElementById('pickerSheetTitle');
  const subEl = document.getElementById('pickerSheetSub');
  const dTitleEl = document.getElementById('pickerSheetTitleDesktop');
  const dSubEl = document.getElementById('pickerSheetSubDesktop');
  
  if(editingSheetItemId !== null){
    const idx = sheetItems.findIndex(item => item.id === editingSheetItemId);
    const msgTitle = `コードを変更中 (${idx + 1}番目)`;
    const msgSub = `新しいコードフォームを選ぶと、元の位置と入れ替わります。`;
    if(titleEl) titleEl.textContent = msgTitle;
    if(subEl) subEl.textContent = msgSub;
    if(dTitleEl) dTitleEl.textContent = msgTitle;
    if(dSubEl) dSubEl.textContent = msgSub;
  } else {
    const origTitle = 'コード選択';
    const origSub = '実音で検索し、カポ時は自動でフォームに変換します。';
    if(titleEl) titleEl.textContent = origTitle;
    if(subEl) subEl.textContent = origSub;
    if(dTitleEl) dTitleEl.textContent = origTitle;
    if(dSubEl) dSubEl.textContent = origSub;
  }
}

function updateCapoUi(){capoGrids.forEach(grid=>[...grid.children].forEach(btn=>btn.classList.toggle('selected', Number(btn.dataset.capo)===capoFret))); if(capoFret>0){capoIndicator.textContent=`Capo ${capoFret}`; capoIndicator.classList.add('show')} else capoIndicator.classList.remove('show'); const pill=document.getElementById('sheetCapoPill'); if(pill) pill.textContent=`Capo ${capoFret}`}
function renderResults(){currentChordMeta.textContent=''; updateCapoUi(); if(selectedRoot===null||selectedQuality===null){currentChordLabel.textContent='コードを選択'; modeLabel.textContent='コード'; resultBody.innerHTML=`<div class="empty"><div><div class="orb"></div><h3>準備完了</h3><p>実音でコードを選ぶと、カポがある場合は自動でフォームに変換して候補を表示します。</p></div></div>`; return;} const conv=currentConversion(); const specialBassMode=conv.soundingBass!==null&&!isChordTone(conv.soundingRoot,selectedQuality,conv.soundingBass); currentChordLabel.textContent=conv.soundingName; modeLabel.textContent=conv.soundingBass===null?'コード':(specialBassMode?'特殊':'分数'); const shapes=getShapesFor(conv.formRoot,selectedQuality,conv.formBass); if(!shapes.length){resultBody.innerHTML=`<div class="empty"><div><div class="orb"></div><h3>候補なし</h3><p>別のベース音・ルート・コード種類・カポを試してください。</p></div></div>`; return;} 

  const btnClass = editingSheetItemId !== null ? 'card-action-btn update' : 'card-action-btn add';
  const btnText = editingSheetItemId !== null ? '変更を確定' : '楽譜に追加';

  resultBody.innerHTML=`<h3 class="group-title">候補</h3><div class="diagram-grid">${shapes.map((shape,idx)=>{const info=parseShapeInfo(shape,conv.formRoot,selectedQuality,conv.formBass); return `<article class="diagram-card"><div class="diagram-svg-wrap">${renderDiagramSVG(shape,false)}</div><div class="voicing-meta"><span class="meta-pill">${info.tones}</span></div><div class="card-actions"><button class="${btnClass}" type="button" data-add-shape="${idx}">${btnText}</button></div></article>`}).join('')}</div>`; [...resultBody.querySelectorAll('[data-add-shape]')].forEach(btn=>btn.addEventListener('click',()=>addShapeToSheet(shapes[Number(btn.dataset.addShape)], conv)))}
function setRoot(pc){selectedRoot=pc; rootGrids.forEach(grid=>[...grid.children].forEach((c,i)=>{const on=i===pc; c.classList.toggle('selected',on); c.setAttribute('aria-pressed',on?'true':'false')})); renderResults()}
function setQuality(key){selectedQuality=key; qualityGrids.forEach(grid=>[...grid.children].forEach((c,i)=>{const on=QUALITIES[i].key===key; c.classList.toggle('selected',on); c.setAttribute('aria-pressed',on?'true':'false')})); renderResults()}
function setBass(pcOrNull){selectedBass=pcOrNull; bassGrids.forEach(grid=>[...grid.children].forEach(btn=>{const val=btn.dataset.bass; const on=(pcOrNull===null&&val==='none')||(pcOrNull!==null&&val===String(pcOrNull)); btn.classList.toggle('selected',on)})); renderResults()}
function setCapo(capo){capoFret=capo; updateCapoUi(); renderResults(); renderSheet()}
function createButtons(){NOTE_NAMES.forEach((n,pc)=>{rootGrids.forEach(target=>{const btn=document.createElement('button'); btn.className='note-btn'; btn.textContent=n; btn.type='button'; btn.setAttribute('aria-pressed','false'); btn.addEventListener('click',()=>setRoot(pc)); target.appendChild(btn)})}); QUALITIES.forEach(q=>{qualityGrids.forEach(target=>{const btn=document.createElement('button'); btn.className='chip'; btn.textContent=q.label; btn.type='button'; btn.setAttribute('aria-pressed','false'); btn.addEventListener('click',()=>setQuality(q.key)); target.appendChild(btn)})}); bassGrids.forEach(target=>{const noneBtn=document.createElement('button'); noneBtn.className='mini-chip selected'; noneBtn.textContent='なし'; noneBtn.dataset.bass='none'; noneBtn.type='button'; noneBtn.addEventListener('click',()=>setBass(null)); target.appendChild(noneBtn); NOTE_NAMES.forEach((n,pc)=>{const btn=document.createElement('button'); btn.className='mini-chip'; btn.textContent=n; btn.dataset.bass=String(pc); btn.type='button'; btn.addEventListener('click',()=>setBass(pc)); target.appendChild(btn)})}); capoGrids.forEach(target=>{for(let i=0;i<=12;i++){const btn=document.createElement('button'); btn.className='mini-chip'+(i===0?' selected':''); btn.textContent=i===0?'なし':`${i}fr`; btn.dataset.capo=String(i); btn.type='button'; btn.addEventListener('click',()=>setCapo(i)); target.appendChild(btn)}})}
function buildSheetItem(shape,conv){return {id:`${Date.now()}_${Math.random().toString(36).slice(2,8)}`, displayRoot:conv.soundingRoot, displayBass:conv.soundingBass, formRoot:conv.formRoot, formBass:conv.formBass, quality:selectedQuality, capo:capoFret, displayName:conv.soundingName, formName:conv.formName, shape:cloneDeep(shape), addedAt:new Date().toISOString()}}

function addShapeToSheet(shape,conv){if(selectedRoot===null||selectedQuality===null||!shape||!conv) return; 
  if(editingSheetItemId !== null){
    const index = sheetItems.findIndex(item => item.id === editingSheetItemId);
    if(index >= 0){
      const updatedItem = buildSheetItem(shape, conv);
      updatedItem.id = editingSheetItemId;
      sheetItems[index] = updatedItem;
    }
    editingSheetItemId = null;
    updatePickerTitle();
    renderSheet();
    closePicker();
  } else {
    sheetItems.push(buildSheetItem(shape,conv)); 
    renderSheet(); 
    openSongSheet();
  }
}

function renderSheet(){
  const wrap=document.getElementById('songGridWrap'), countPill=document.getElementById('sheetCountPill'); 
  countPill.textContent=`コード数 ${sheetItems.length}`; 
  updateCapoUi(); 
  if(!sheetItems.length){
    wrap.innerHTML=`<div class="empty" style="min-height:220px"><div><div class="orb"></div><h3>楽譜は空です</h3><p>候補カードの「楽譜に追加」を押すと、図付きの譜面としてここに並びます。JSON保存・読込にも対応しています。</p></div></div>`; 
    return;
  } 
  wrap.innerHTML=`<div class="song-grid">${sheetItems.map((item,idx)=>{
    const isEditingThis = item.id === editingSheetItemId ? ' editing-active' : '';
    return `<article class="song-card${isEditingThis}">
      <div class="song-name">${item.displayName}</div>
      <div class="song-svg">${renderDiagramSVG(item.shape,true)}</div>
      <div class="song-controls">
        <button class="song-btn" type="button" data-sheet-action="left" data-sheet-id="${item.id}">←</button>
        <button class="song-btn" type="button" data-sheet-action="right" data-sheet-id="${item.id}">→</button>
        <button class="song-btn danger" type="button" data-sheet-action="delete" data-sheet-id="${item.id}">削除</button>
        <button class="song-btn" type="button" data-sheet-action="change" data-sheet-id="${item.id}">変更</button>
      </div>
    </article>`
  }).join('')}</div>`; 
  [...wrap.querySelectorAll('[data-sheet-action]')].forEach(btn=>btn.addEventListener('click',()=>handleSheetAction(btn.dataset.sheetAction,btn.dataset.sheetId)))
}

function moveSheetItem(id,delta){const index=sheetItems.findIndex(item=>item.id===id); if(index<0) return; const target=index+delta; if(target<0||target>=sheetItems.length) return; const [item]=sheetItems.splice(index,1); sheetItems.splice(target,0,item); renderSheet()}

function handleSheetAction(action,id){const index=sheetItems.findIndex(item=>item.id===id); if(index<0) return; if(action==='left') return moveSheetItem(id,-1); if(action==='right') return moveSheetItem(id,1); if(action==='delete'){if(editingSheetItemId === id) editingSheetItemId = null; sheetItems.splice(index,1); renderSheet(); return;} if(action==='duplicate'){const item=cloneDeep(sheetItems[index]); item.id=`${Date.now()}_${Math.random().toString(36).slice(2,8)}`; sheetItems.splice(index+1,0,item); renderSheet(); return;} 
  if(action==='change'){
    const item=sheetItems[index]; 
    editingSheetItemId = id;
    
    updatePickerTitle();
    setRoot(item.displayRoot); 
    setQuality(item.quality); 
    setBass(item.displayBass); 
    setCapo(item.capo||0); 
    
    renderSheet();
    resultBody.scrollTop=0;
    return;
  }
  if(action==='focus'){const item=sheetItems[index]; setRoot(item.displayRoot); setQuality(item.quality); setBass(item.displayBass); setCapo(item.capo||0); closeSongSheet(); resultBody.scrollTop=0;}}
function clearSheet(){sheetItems=[]; editingSheetItemId = null; renderSheet()}
function saveSheetAsJson(){const payload={version:3, app:'Chord Atlas', exportedAt:new Date().toISOString(), capo:capoFret, items:sheetItems}; const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; const stamp=new Date().toISOString().slice(0,19).replace(/[T:]/g,'-'); a.download=`chord-atlas-sheet-${stamp}.json`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url)}
async function handleJsonLoad(e){const file=e.target.files&&e.target.files[0]; if(!file) return; try{const text=await file.text(); const data=JSON.parse(text); if(!data||!Array.isArray(data.items)) throw new Error('Invalid JSON'); sheetItems=data.items.map(item=>({id:item.id||`${Date.now()}_${Math.random().toString(36).slice(2,8)}`, displayRoot:Number(item.displayRoot ?? item.root ?? 0), displayBass:item.displayBass===null||item.displayBass===undefined?(item.bass===null||item.bass===undefined?null:Number(item.bass)):Number(item.displayBass), formRoot:Number(item.formRoot ?? item.root ?? 0), formBass:item.formBass===null||item.formBass===undefined?(item.bass===null||item.bass===undefined?null:Number(item.bass)):Number(item.formBass), quality:String(item.quality), capo:Number(item.capo||0), displayName:String(item.displayName || item.chordName || chordDisplayText(Number(item.displayRoot ?? item.root ?? 0), String(item.quality), item.displayBass===null||item.displayBass===undefined?(item.bass===null||item.bass===undefined?null:Number(item.bass)):Number(item.displayBass))), formName:String(item.formName || chordDisplayText(Number(item.formRoot ?? item.root ?? 0), String(item.quality), item.formBass===null||item.formBass===undefined?(item.bass===null||item.bass===undefined?null:Number(item.bass)):Number(item.formBass))), shape:{...item.shape, frets:Array.isArray(item.shape&&item.shape.frets)?item.shape.frets.map(v=>v===null?null:Number(v)):[null,null,null,null,null,null]}, addedAt:item.addedAt||new Date().toISOString()})); if(typeof data.capo==='number'&&!Number.isNaN(data.capo)) capoFret=data.capo; editingSheetItemId = null; renderSheet(); renderResults(); openSongSheet()} catch(err){alert('JSONの読込に失敗しました。形式を確認してください。'); console.error(err)} finally{e.target.value=''}}
function resetAll(){selectedRoot=null; selectedQuality=null; selectedBass=null; capoFret=0; editingSheetItemId = null; updatePickerTitle(); rootGrids.forEach(grid=>[...grid.children].forEach(c=>{c.classList.remove('selected'); c.setAttribute('aria-pressed','false')})); qualityGrids.forEach(grid=>[...grid.children].forEach(c=>{c.classList.remove('selected'); c.setAttribute('aria-pressed','false')})); bassGrids.forEach(grid=>[...grid.children].forEach(btn=>btn.classList.toggle('selected',btn.dataset.bass==='none'))); capoGrids.forEach(grid=>[...grid.children].forEach(btn=>btn.classList.toggle('selected',btn.dataset.capo==='0'))); renderResults(); renderSheet(); const cs=document.getElementById('controlsScroll'); const csd=document.getElementById('controlsScrollDesktop'); if(cs) cs.scrollTop=0; if(csd) csd.scrollTop=0; resultBody.scrollTop=0;}

openPickerBtn.addEventListener('click',openPickerWithNewMode); openSongSheetBtn.addEventListener('click',openSongSheet); fabOpenBtn.addEventListener('click',openPickerWithNewMode); fabSongBtn.addEventListener('click',openSongSheet); overlay.addEventListener('click',closePicker); sheetOverlay.addEventListener('click',closeSongSheet); resetBtnTop.addEventListener('click',resetAll); sortSelect.addEventListener('change',e=>{selectedSort=e.target.value; renderResults()}); document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePicker(); closeSongSheet()}})
function syncUiVisibility(){if(!isMobile()){fabOpenBtn.style.display='none'; fabSongBtn.style.display='none'; document.body.classList.add('desktop-open'); closePicker()} else {fabOpenBtn.style.display='block'; fabSongBtn.style.display='block'; document.body.classList.remove('desktop-open')}}
window.addEventListener('resize',syncUiVisibility); createButtons(); syncUiVisibility(); renderResults(); renderSheet();
