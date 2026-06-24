const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const STRING_PC = [4,9,2,7,11,4];
const MAX_FRET = 15;
const QUALITIES = [
  {key:'maj',suffix:'',label:'Major',intervals:[0,4,7]},
  {key:'min',suffix:'m',label:'Minor',intervals:[0,3,7]},
  {key:'7',suffix:'7',label:'7',intervals:[0,4,7,10]},
  {key:'m7',suffix:'m7',label:'m7',intervals:[0,3,7,10]},
  {key:'maj7',suffix:'maj7',label:'maj7',intervals:[0,4,7,11]},
  {key:'6',suffix:'6',label:'6',intervals:[0,4,7,9]},
  {key:'m6',suffix:'m6',label:'m6',intervals:[0,3,7,9]},
  {key:'dim',suffix:'dim',label:'dim',intervals:[0,3,6]},
  {key:'dim7',suffix:'dim7',label:'dim7',intervals:[0,3,6,9]},
  {key:'m7b5',suffix:'m7♭5',label:'m7♭5',intervals:[0,3,6,10]},
  {key:'aug',suffix:'aug',label:'aug',intervals:[0,4,8]},
  {key:'sus4',suffix:'sus4',label:'sus4',intervals:[0,5,7]},
  {key:'sus2',suffix:'sus2',label:'sus2',intervals:[0,2,7]}
];
const QUALITY_BY_KEY = Object.fromEntries(QUALITIES.map(q => [q.key, q]));
const EXPLICIT_FORMS = {
 'C_maj':[{label:'Open',frets:[null,3,2,0,1,0]},{label:'C shape / 12fr',frets:[8,10,10,9,8,8]},{label:'A shape / 3fr',frets:[null,3,5,5,5,3]}],
 'D_maj':[{label:'Open',frets:[null,null,0,2,3,2]},{label:'A shape / 5fr',frets:[null,5,7,7,7,5]},{label:'E shape / 10fr',frets:[10,12,12,11,10,10]}],
 'E_maj':[{label:'Open',frets:[0,2,2,1,0,0]},{label:'A shape / 7fr',frets:[null,7,9,9,9,7]},{label:'C shape / 4fr',frets:[null,7,6,4,5,4]}],
 'G_maj':[{label:'Open',frets:[3,2,0,0,0,3]},{label:'E shape / 3fr',frets:[3,5,5,4,3,3]},{label:'D shape / 7fr',frets:[null,null,5,7,8,7]}],
 'A_maj':[{label:'Open',frets:[null,0,2,2,2,0]},{label:'E shape / 5fr',frets:[5,7,7,6,5,5]},{label:'D shape / 9fr',frets:[null,null,7,9,10,9]}],
 'A_min':[{label:'Open',frets:[null,0,2,2,1,0]},{label:'E shape / 5fr',frets:[5,7,7,5,5,5]},{label:'Am shape / 12fr',frets:[null,12,14,14,13,12]}],
 'D_min':[{label:'Open',frets:[null,null,0,2,3,1]},{label:'A shape / 5fr',frets:[null,5,7,7,6,5]},{label:'E shape / 10fr',frets:[10,12,12,10,10,10]}],
 'E_min':[{label:[0,2,2,0,0,0],label:'Open',frets:[0,2,2,0,0,0]},{label:'Am shape / 7fr',frets:[null,7,9,9,8,7]},{label:'Em shape / 12fr',frets:[12,14,14,12,12,12]}],
 'A_7':[{label:'Open',frets:[null,0,2,0,2,0]},{label:'E7 shape / 5fr',frets:[5,7,5,6,5,5]},{label:'A7 barre / 12fr',frets:[null,12,14,12,14,12]}],
 'C_7':[{label:'Open',frets:[null,3,2,3,1,0]},{label:'A7 shape / 3fr',frets:[null,3,5,3,5,3]},{label:'E7 shape / 8fr',frets:[8,10,8,9,8,8]}],
 'D_7':[{label:'Open',frets:[null,null,0,2,1,2]},{label:'A7 shape / 5fr',frets:[null,5,7,5,7,5]},{label:'E7 shape / 10fr',frets:[10,12,10,11,10,10]}],
 'E_7':[{label:'Open',frets:[0,2,0,1,0,0]},{label:'A7 shape / 7fr',frets:[null,7,9,7,9,7]},{label:'E7 shape / 12fr',frets:[12,14,12,13,12,12]}],
 'G_7':[{label:'Open',frets:[3,2,0,0,0,1]},{label:'E7 shape / 3fr',frets:[3,5,3,4,3,3]},{label:'D7 shape / 7fr',frets:[null,null,5,7,6,7]}],
 'A_m7':[{label:'Open',frets:[null,0,2,0,1,0]},{label:'Em7 shape / 5fr',frets:[5,7,5,5,5,5]},{label:'Am7 shape / 12fr',frets:[null,12,14,12,13,12]}],
 'D_m7':[{label:'Open',frets:[null,null,0,2,1,1]},{label:'Am7 shape / 5fr',frets:[null,5,7,5,6,5]},{label:'Em7 shape / 10fr',frets:[10,12,10,10,10,10]}],
 'E_m7':[{label:'Open',frets:[0,2,0,0,0,0]},{label:'Am7 shape / 7fr',frets:[null,7,9,7,8,7]},{label:'Em7 shape / 12fr',frets:[12,14,12,12,12,12]}],
 'C_maj7':[{label:'Open',frets:[null,3,2,0,0,0]},{label:'Amaj7 shape / 3fr',frets:[null,3,5,4,5,3]},{label:'Emaj7 shape / 8fr',frets:[8,10,9,9,8,8]}],
 'D_maj7':[{label:'Open',frets:[null,null,0,2,2,2]},{label:'Amaj7 shape / 5fr',frets:[null,5,7,6,7,5]},{label:'Emaj7 shape / 10fr',frets:[10,12,11,11,10,10]}],
 'E_maj7':[{label:'Open',frets:[0,2,1,1,0,0]},{label:'Amaj7 shape / 7fr',frets:[null,7,9,8,9,7]},{label:'Emaj7 shape / 12fr',frets:[12,14,13,13,12,12]}],
 'G_maj7':[{label:'Open',frets:[3,2,0,0,0,2]},{label:'Emaj7 shape / 3fr',frets:[3,5,4,4,3,3]},{label:'Dmaj7 shape / 7fr',frets:[null,null,5,7,7,7]}],
 'A_maj7':[{label:'Open',frets:[null,0,2,1,2,0]},{label:'Emaj7 shape / 5fr',frets:[5,7,6,6,5,5]},{label:'Dmaj7 shape / 9fr',frets:[null,null,7,9,9,9]}]
};
const MOVABLE_TEMPLATES = [
 {quality:'maj',label:'E shape',frets:[0,2,2,1,0,0],rootString:0,rootFret:0},{quality:'maj',label:'A shape',frets:[null,0,2,2,2,0],rootString:1,rootFret:0},{quality:'maj',label:'C shape',frets:[null,3,2,0,1,0],rootString:1,rootFret:3},{quality:'maj',label:'G shape',frets:[3,2,0,0,0,3],rootString:0,rootFret:3},{quality:'maj',label:'D shape',frets:[null,null,0,2,3,2],rootString:2,rootFret:0},
 {quality:'min',label:'Em shape',frets:[0,2,2,0,0,0],rootString:0,rootFret:0},{quality:'min',label:'Am shape',frets:[null,0,2,2,1,0],rootString:1,rootFret:0},{quality:'min',label:'Dm shape',frets:[null,null,0,2,3,1],rootString:2,rootFret:0},{quality:'min',label:'Cm shape',frets:[null,3,5,5,4,3],rootString:1,rootFret:3},
 {quality:'7',label:'E7 shape',frets:[0,2,0,1,0,0],rootString:0,rootFret:0},{quality:'7',label:'A7 shape',frets:[null,0,2,0,2,0],rootString:1,rootFret:0},{quality:'7',label:'D7 shape',frets:[null,null,0,2,1,2],rootString:2,rootFret:0},{quality:'7',label:'C7 shape',frets:[null,3,2,3,1,0],rootString:1,rootFret:3},
 {quality:'m7',label:'Em7 shape',frets:[0,2,0,0,0,0],rootString:0,rootFret:0},{quality:'m7',label:'Am7 shape',frets:[null,0,2,0,1,0],rootString:1,rootFret:0},{quality:'m7',label:'Dm7 shape',frets:[null,null,0,2,1,1],rootString:2,rootFret:0},{quality:'m7',label:'Cm7 shape',frets:[null,3,5,3,4,3],rootString:1,rootFret:3},
 {quality:'maj7',label:'Emaj7 shape',frets:[0,2,1,1,0,0],rootString:0,rootFret:0},{quality:'maj7',label:'Amaj7 shape',frets:[null,0,2,1,2,0],rootString:1,rootFret:0},{quality:'maj7',label:'Dmaj7 shape',frets:[null,null,0,2,2,2],rootString:2,rootFret:0},{quality:'maj7',label:'Cmaj7 shape',frets:[null,3,2,0,0,0],rootString:1,rootFret:3},
 {quality:'sus4',label:'Esus4 shape',frets:[0,2,2,2,0,0],rootString:0,rootFret:0},{quality:'sus4',label:'Asus4 shape',frets:[null,0,2,2,3,0],rootString:1,rootFret:0},{quality:'sus4',label:'Dsus4 shape',frets:[null,null,0,2,3,3],rootString:2,rootFret:0},
 {quality:'sus2',label:'Asus2 shape',frets:[null,0,2,2,0,0],rootString:1,rootFret:0},{quality:'sus2',label:'Dsus2 shape',frets:[null,null,0,2,3,0],rootString:2,rootFret:0},
 {quality:'6',label:'A6 shape',frets:[null,0,2,2,2,2],rootString:1,rootFret:0},{quality:'6',label:'E6 shape',frets:[0,2,2,1,2,0],rootString:0,rootFret:0},{quality:'m6',label:'Am6 shape',frets:[null,0,2,2,1,2],rootString:1,rootFret:0},
 {quality:'aug',label:'Eaug shape',frets:[0,3,2,1,1,0],rootString:0,rootFret:0},{quality:'dim',label:'Bdim shape',frets:[null,2,3,1,3,1],rootString:1,rootFret:2},{quality:'dim7',label:'Cdim7 shape',frets:[null,3,4,2,4,2],rootString:1,rootFret:3},{quality:'m7b5',label:'Bm7b5 shape',frets:[null,2,3,2,3,2],rootString:1,rootFret:2}
];
const SLASH_FORMS = {
 'C_maj_E':[{label:'Open slash',frets:[0,3,2,0,1,0]}],'C_maj_G':[{label:'Open slash',frets:[3,3,2,0,1,0]}],'D_maj_F#':[{label:'Open slash',frets:[2,null,0,2,3,2]}],'E_maj_G#':[{label:'Open slash',frets:[4,2,2,1,0,0]}],'G_maj_B':[{label:'Open slash',frets:[null,2,0,0,0,3]}],'A_maj_C#':[{label:'Slash / C# bass',frets:[null,4,2,2,2,0]}],'A_min_C':[{label:'Open slash',frets:[null,3,2,2,1,0]}],'D_min_F':[{label:'Open slash',frets:[1,null,0,2,3,1]}],'E_min_G':[{label:'Open slash',frets:[3,2,2,0,0,0]}],'G_7_B':[{label:'Open slash',frets:[null,2,0,0,0,1]}],'C_maj7_E':[{label:'Open slash',frets:[0,3,2,0,0,0]}],'G_maj7_B':[{label:'Open slash',frets:[null,2,0,0,0,2]}]
};
const SLASH_TEMPLATE_LIBRARY = [
 {quality:'maj',bassInterval:4,label:'Open 3rd bass',templateRoot:'C',frets:[0,3,2,0,1,0]}, {quality:'maj',bassInterval:7,label:'Open 5th bass',templateRoot:'C',frets:[3,3,2,0,1,0]},
 {quality:'min',bassInterval:3,label:'Open b3 bass',templateRoot:'A',frets:[null,3,2,2,1,0]}, {quality:'min',bassInterval:7,label:'Open 5th bass',templateRoot:'A',frets:[0,0,2,2,1,0]},
 {quality:'7',bassInterval:4,label:'Open 3rd bass',templateRoot:'C',frets:[0,3,2,3,1,0]}, {quality:'7',bassInterval:10,label:'b7 bass',templateRoot:'D',frets:[null,3,0,2,1,2]},
 {quality:'m7',bassInterval:3,label:'b3 bass',templateRoot:'A',frets:[null,3,2,0,1,0]}, {quality:'m7',bassInterval:10,label:'b7 bass',templateRoot:'A',frets:[3,0,2,0,1,0]},
 {quality:'maj7',bassInterval:4,label:'3rd bass',templateRoot:'C',frets:[0,3,2,0,0,0]}, {quality:'maj7',bassInterval:11,label:'7th bass',templateRoot:'C',frets:[null,2,2,0,0,0]},
 {quality:'sus2',bassInterval:2,label:'2nd bass',templateRoot:'D',frets:[2,null,0,2,3,0]}, {quality:'sus4',bassInterval:5,label:'4th bass',templateRoot:'D',frets:[5,null,0,2,3,3]}
];
