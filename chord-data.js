:root{
      --panel:rgba(18,27,41,.84); --panel-strong:rgba(14,21,33,.96);
      --line:rgba(255,255,255,.09); --line-strong:rgba(255,255,255,.15);
      --text:#ecf3ff; --muted:#aab9d0; --muted2:#8c9eb8;
      --accent:#67d4ff; --accent3:#4ef1c0; --warning:#ffbd66; --danger:#ff8ea1;
      --shadow:0 16px 42px rgba(0,0,0,.30); --shadow-soft:0 10px 24px rgba(0,0,0,.20);
    }
    *{box-sizing:border-box}
    html,body{margin:0;padding:0;height:100%}
    body{
      min-height:100vh;color:var(--text);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;
      background:
        radial-gradient(circle at top left, rgba(124,140,255,.18), transparent 28%),
        radial-gradient(circle at top right, rgba(103,212,255,.14), transparent 24%),
        linear-gradient(180deg, #091018 0%, #0b1017 32%, #0d1320 100%);
      -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow:hidden
    }
    #currentChordMeta{display:none!important}
    .noise{position:fixed;inset:0;pointer-events:none;opacity:.05;background-image:radial-gradient(rgba(255,255,255,.5) .5px, transparent .7px);background-size:10px 10px;mix-blend-mode:soft-light}
    .app{position:relative;height:100dvh;width:100%;padding:8px;min-height:0}
    .main-panel{position:relative;height:100%;min-height:0;background:var(--panel);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);overflow:hidden;display:flex;flex-direction:column;min-width:0}
    .topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line);background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));flex:0 0 auto;flex-wrap:nowrap;min-width:0}
    .title-wrap{min-width:0;flex:1 1 auto;display:flex;align-items:center;gap:10px}
    .title{margin:0;font-size:clamp(20px,3vw,30px);line-height:1;letter-spacing:-.03em;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .title .slash{color:var(--warning)}
    .capo-indicator{display:none;flex:0 0 auto;padding:5px 9px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--warning);font-size:11px;font-weight:800;white-space:nowrap}
    .capo-indicator.show{display:inline-flex;align-items:center}
    .top-actions{display:flex;align-items:center;gap:8px;flex:0 0 auto;flex-wrap:nowrap;justify-content:flex-end;min-width:0}
    .badge{display:inline-flex;align-items:center;gap:6px;padding:6px 9px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--muted);font-size:11px;font-weight:800;white-space:nowrap}
    .badge strong{color:var(--text);font-size:12px}
    .toolbar-btn,.note-btn,.chip,.mini-chip,.action-btn,.sheet-close,.sort-select,.card-action-btn,.song-btn{appearance:none;-webkit-appearance:none;border:none;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;transition:transform .12s ease,border-color .12s ease,background .12s ease,color .12s ease,box-shadow .12s ease}
    .toolbar-btn:active,.note-btn:active,.chip:active,.mini-chip:active,.action-btn:active,.sheet-close:active,.card-action-btn:active,.song-btn:active{transform:scale(.98)}
    .toolbar-btn{min-height:36px;padding:6px 12px;border-radius:10px;font-size:13px;font-weight:800;white-space:nowrap}
    .toolbar-primary{color:#051018;background:linear-gradient(135deg,var(--accent3),var(--accent));box-shadow:0 10px 18px rgba(78,241,192,.14)}
    .toolbar-secondary{color:var(--muted);border:1px solid var(--line);background:rgba(255,255,255,.03)}
    .toolbar-accent{color:#eaf7ff;border:1px solid rgba(103,212,255,.28);background:linear-gradient(135deg, rgba(103,212,255,.16), rgba(124,140,255,.12))}
    .sort-wrap{display:flex;align-items:center;gap:6px;padding:4px 8px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.03);white-space:nowrap}
    .sort-label{font-size:10px;font-weight:800;color:var(--muted);letter-spacing:.08em;text-transform:uppercase}
    .sort-select{min-height:26px;padding:4px 24px 4px 8px;border-radius:8px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--text);font-size:11px;font-weight:700;outline:none}
    .result-body{padding:12px;flex:1 1 auto;min-height:0;width:100%;display:block;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
    .group-title{margin:0 0 12px;color:var(--muted);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
    .diagram-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch;align-content:start;width:100%}
    .diagram-card{background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.018));border:1px solid var(--line);border-radius:16px;padding:12px;box-shadow:var(--shadow-soft);display:flex;flex-direction:column;min-width:0;min-height:220px}
    .diagram-svg-wrap{width:100%;min-height:150px;display:flex;align-items:center;justify-content:center;margin-top:0}
    .diagram-svg-wrap svg{display:block;width:100%;max-width:118px;height:auto;overflow:visible;flex:0 0 auto}
    .voicing-meta{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:auto;padding-top:8px}
    .card-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}
    .meta-pill{padding:5px 8px;border-radius:999px;background:rgba(255,255,255,.035);border:1px solid var(--line);color:var(--muted);font-size:11px;font-weight:700;max-width:100%;overflow-wrap:anywhere}
    .meta-pill.warning{color:#fff;border-color:rgba(255,189,102,.38);background:linear-gradient(135deg, rgba(255,189,102,.16), rgba(124,140,255,.12))}
    .meta-pill.danger{color:#fff;border-color:rgba(255,142,161,.35);background:linear-gradient(135deg, rgba(255,142,161,.18), rgba(124,140,255,.12))}
    .card-action-btn{min-height:34px;padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--text)}
    .card-action-btn.add{background:linear-gradient(135deg, rgba(78,241,192,.18), rgba(103,212,255,.12));border-color:rgba(78,241,192,.35)}
    .card-action-btn.update{background:linear-gradient(135deg, rgba(255,189,102,.25), rgba(78,241,192,.20));border-color:var(--warning);color:#fff}
    .empty{display:grid;place-items:center;min-height:260px;text-align:center;padding:20px}
    .empty .orb{width:46px;height:46px;border-radius:999px;background:radial-gradient(circle at 30% 30%, rgba(255,255,255,.35), transparent 30%),linear-gradient(135deg, rgba(103,212,255,.35), rgba(124,140,255,.28), rgba(78,241,192,.20));box-shadow:0 0 50px rgba(103,212,255,.18);margin:0 auto 12px}
    .empty h3{margin:0 0 8px;font-size:22px;letter-spacing:-.02em}
    .empty p{max-width:580px;margin:0 auto;color:var(--muted);line-height:1.6;font-size:14px}
    .overlay,.sheet-overlay{position:fixed;inset:0;background:rgba(2,7,15,.58);opacity:0;pointer-events:none;transition:opacity .18s ease;z-index:20}
    .overlay.open,.sheet-overlay.open{opacity:1;pointer-events:auto}
    .picker-sheet,.song-sheet{position:fixed;left:50%;transform:translateX(-50%) translateY(110%);bottom:8px;width:min(92vw,440px);max-height:78dvh;background:var(--panel-strong);border:1px solid var(--line);border-radius:22px;box-shadow:0 24px 50px rgba(0,0,0,.38);overflow:hidden;display:flex;flex-direction:column;z-index:30;transition:transform .22s ease}
    .picker-sheet.open,.song-sheet.open{transform:translateX(-50%) translateY(0)}
    .song-sheet{z-index:35;width:min(96vw,980px);max-height:80dvh}
    .desktop-selector{display:block;position:fixed;top:8px;right:8px;bottom:8px;width:min(360px,31vw);background:var(--panel-strong);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);overflow:hidden;z-index:25}
    .desktop-selector .controls-scroll{height:calc(100% - 53px)}
    .desktop-selector .sheet-close{display:none}
    body.desktop-open .app{padding-right:min(376px, calc(31vw + 16px))}
    body.desktop-open .overlay{display:none}
    .sheet-head{padding:12px 14px 10px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;flex:0 0 auto;background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01))}
    .sheet-title{font-size:15px;font-weight:800;letter-spacing:.03em}
    .sheet-subtitle{color:var(--muted);font-size:12px;margin-top:2px}
    .sheet-close{width:34px;height:34px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid var(--line);color:var(--muted);font-size:18px;line-height:1}
    
    /* ★ コード選択画面全体の余白をコンパクト化 */
    .controls-scroll{padding:10px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
    .section{margin-bottom:8px}.section:last-child{margin-bottom:0}
    .section-label{display:flex;align-items:center;gap:8px;margin:0 0 6px;color:var(--muted);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
    .section-label::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--line-strong),transparent)}
    
    /* ★ グリッドの隙間(gap)を 8px から 5px に縮小 */
    .note-grid,.slash-row,.capo-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
    .quality-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
    
    /* ★ 各ボタンの高さ(min-height)を低く抑えて縦スクロールを削減 */
    .note-btn{min-height:36px;border-radius:9px;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));color:var(--text);font-weight:700;font-size:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
    .note-btn.selected{background:linear-gradient(135deg,rgba(103,212,255,.25),rgba(124,140,255,.22));border-color:rgba(103,212,255,.55);box-shadow:0 0 0 1px rgba(103,212,255,.25) inset,0 8px 20px rgba(103,212,255,.12);color:#fff}
    .chip{min-height:36px;padding:6px 8px;border-radius:9px;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));color:var(--text);font-size:12px;font-weight:700;text-align:center;line-height:1.2}
    .chip.selected{border-color:rgba(78,241,192,.48);background:linear-gradient(135deg,rgba(78,241,192,.18),rgba(103,212,255,.12));box-shadow:0 8px 20px rgba(78,241,192,.08)}
    .mini-chip{min-height:32px;padding:4px 4px;border-radius:8px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--muted);font-size:11px;font-weight:800}
    .mini-chip.selected{background:linear-gradient(135deg,rgba(255,189,102,.18),rgba(124,140,255,.16));border-color:rgba(255,189,102,.45);color:#fff}
    
    .action-row,.sheet-actions,.sheet-kpi,.song-meta{display:flex;gap:8px;flex-wrap:wrap}
    .action-row{margin-top:6px}
    .action-btn{min-height:32px;padding:4px 12px;border-radius:8px;font-size:12px;font-weight:800}
    .action-secondary{color:var(--muted);border:1px solid var(--line);background:rgba(255,255,255,.03)}
    .action-primary{color:#051018;background:linear-gradient(135deg,var(--accent3),var(--accent))}
    
    .song-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(120px,1fr))!important;gap:6px!important;align-content:start}
    .song-card{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.018));border:1px solid var(--line);border-radius:12px;padding:8px!important;box-shadow:var(--shadow-soft);display:flex!important;flex-direction:column!important;min-width:0;height:auto!important;min-height:165px!important;overflow:visible!important}
    .song-num{font-size:11px;font-weight:900;color:var(--muted);letter-spacing:.12em;text-transform:uppercase}
    .song-name{margin-top:2px;margin-bottom:2px;font-size:12px!important;font-weight:900;line-height:1.2;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;text-anchor:middle;text-align:center;min-height:15px;display:block!important}
    .song-sound{margin-top:4px;font-size:11px;color:var(--muted2);min-height:16px}
    .song-svg{display:flex!important;justify-content:center!important;align-items:center!important;min-height:85px!important;height:85px!important;margin:2px 0 6px 0!important;padding:0 4px!important}
    .song-svg svg{width:100%;max-width:86px;height:auto}
    .song-controls{display:flex!important;flex-direction:row!important;gap:3px!important;margin-top:auto!important;width:100%!important;flex-wrap:nowrap!important;align-items:center!important;padding-top:4px!important}
    .song-btn{flex:1!important;width:0!important;min-width:0!important;min-height:28px!important;height:28px!important;border-radius:5px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--muted);font-size:11px!important;font-weight:900;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important}
    .song-btn.danger{color:#fff;border-color:rgba(255,142,161,.34);background:linear-gradient(135deg, rgba(255,142,161,.16), rgba(124,140,255,.10))}
    
    .song-card.editing-active{border-color:var(--warning)!important;box-shadow:0 0 12px rgba(255,189,102,.35)!important}
    
    .hidden-input{display:none!important}
    .fab,.fab-sheet{position:fixed;right:14px;z-index:15;display:none}
    .fab{bottom:14px}.fab-sheet{bottom:64px}
    @media (min-width:1200px){.diagram-grid{grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:12px}.diagram-card{min-height:240px;padding:10px}}
    @media (min-width:1600px){.diagram-grid{grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:10px}.diagram-card{min-height:225px;padding:9px}.meta-pill{font-size:10px;padding:4px 7px}}
    @media (max-width:900px){.diagram-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.badge.mode-badge{display:none}}
    @media (max-width:640px){.app{padding:8px} .topbar{align-items:center;gap:8px;padding:8px 10px}.title-wrap{flex:1 1 auto;min-width:0;gap:8px}.title{font-size:20px}.capo-indicator{font-size:10px;padding:4px 7px}.badge{font-size:10px;padding:5px 7px}.sort-wrap{display:none}.top-actions{gap:6px;flex-wrap:nowrap}.toolbar-btn{min-height:40px;padding:6px 12px;font-size:13px}.toolbar-secondary.inline-reset{display:none}.result-body{padding:8px}.diagram-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.diagram-card{min-height:205px;padding:8px;border-radius:14px}.diagram-svg-wrap{min-height:102px}.diagram-svg-wrap svg{max-width:108px}.meta-pill{font-size:11px;padding:4px 6px} .card-action-btn{min-height:32px;font-size:11px;padding:4px 9px}.picker-sheet,.song-sheet{left:8px;right:8px;width:auto;max-height:78dvh;bottom:8px;transform:translateY(110%);border-radius:20px}.picker-sheet.open,.song-sheet.open{transform:translateY(0)}.sheet-head{padding:10px 10px 8px}
      /* モバイル時はさらに快適に収まるよう微調整 */
      .controls-scroll{padding:8px}
      .section{margin-bottom:6px}
      .section-label{font-size:11px;margin-bottom:5px}
      .note-grid,.slash-row,.quality-grid,.capo-grid{gap:5px}
      .note-btn{min-height:34px;font-size:13px}
      .chip{min-height:34px;font-size:11px;padding:5px 6px}
      .mini-chip{min-height:30px;font-size:10px;padding:4px 2px}
      .action-btn{min-height:30px;padding:4px 10px;font-size:12px}
      .fab,.fab-sheet{display:block}.desktop-selector{display:none!important}
    }
