import { BeltIcon, C1Badge, WrestlerPicker } from "../components";

export default function TitlesPage({
  allTitles, champs, titleHistory, contenders, setContenders,
  createTitleOpen, setCreateTitleOpen, newTitleName, setNewTitleName,
  newTitleType, setNewTitleType, newTitleColor, setNewTitleColor, addCustomTitle,
  editingTitle, setEditingTitle, newChamp, setNewChamp, newChamp2, setNewChamp2,
  newSince, setNewSince, changeChampion,
  editingContender, setEditingContender,
  confirmDeleteTitle, setConfirmDeleteTitle, deleteAnyTitle,
  expandTitleHistory, setExpandTitleHistory,
  PP,
}) {
  return (
    <div className="fi">
      <button className="btn" onClick={()=>setCreateTitleOpen(o=>!o)} style={{width:"100%",background:"#1a1a2e",color:"#888",border:"1px solid #252535",fontSize:10,padding:"8px",marginBottom:createTitleOpen?8:14}}>
        {createTitleOpen?"▲ CANCEL":"+ CREATE CUSTOM TITLE"}
      </button>
      {createTitleOpen&&(
        <div style={{background:"#0d0f1a",border:"1px solid #1e6bff33",borderRadius:7,padding:12,marginBottom:14}}>
          <div style={{fontSize:8,color:"#555",letterSpacing:2,marginBottom:8}}>NEW CHAMPIONSHIP</div>
          <input className="inp" placeholder="Title name..." value={newTitleName} onChange={e=>setNewTitleName(e.target.value)} style={{marginBottom:6}} />
          <div style={{display:"flex",gap:6,marginBottom:6}}>
            <select className="inp" value={newTitleType} onChange={e=>setNewTitleType(e.target.value)} style={{flex:1}}>
              <option value="Singles">Singles</option>
              <option value="Tag Team">Tag Team</option>
            </select>
            <div style={{display:"flex",alignItems:"center",gap:6,background:"#12141f",border:"1px solid #252535",borderRadius:4,padding:"4px 8px"}}>
              <span style={{fontSize:9,color:"#555",letterSpacing:1}}>COLOUR</span>
              <input type="color" value={newTitleColor} onChange={e=>setNewTitleColor(e.target.value)} style={{width:28,height:22,border:"none",background:"none",cursor:"pointer",padding:0}} />
            </div>
          </div>
          <button className="btn" onClick={addCustomTitle} disabled={!newTitleName.trim()} style={{width:"100%",background:newTitleName.trim()?"#1e6bff":"#1a1a2e",color:newTitleName.trim()?"#fff":"#444",border:"none",fontSize:11,padding:"8px",fontWeight:900}}>✓ CREATE TITLE</button>
        </div>
      )}
      <div style={{fontSize:9,letterSpacing:3,color:"#444",marginBottom:14}}>CHAMPIONSHIP MANAGEMENT</div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {allTitles.map(title=>{
          const c=champs[title.id]??{holder:"Vacant",since:""}; const hist=Array.isArray(titleHistory[title.id])?titleHistory[title.id]:[]; const showHist=expandTitleHistory[title.id];
          return (
            <div key={title.id} style={{background:"#0d0f1a",border:`1px solid ${title.color}2a`,borderRadius:9}}>
              <div style={{background:`linear-gradient(135deg,${title.color}12,transparent)`,padding:"12px 14px",display:"flex",alignItems:"flex-start",gap:10}}>
                <span style={{flexShrink:0,marginTop:2,display:"flex",alignItems:"center"}}><BeltIcon id={title.id} size={20} /></span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:8,color:title.color,letterSpacing:2,opacity:0.7,marginBottom:2}}>{title.type.toUpperCase()}</div>
                  <div style={{fontSize:14,fontWeight:900,color:"#fff",letterSpacing:1,marginBottom:5}}>{title.name}</div>
                  <div style={{fontSize:9,color:"#555",marginBottom:2,letterSpacing:1}}>CURRENT CHAMPION</div>
                  <div style={{fontSize:17,fontWeight:700,color:title.color}}>{c.holder}</div>
                  {c.since&&<div style={{fontSize:9,color:"#444",marginTop:2}}>Since: {c.since}</div>}
                </div>
                <div style={{display:"flex",gap:5,flexShrink:0}}>
                  <button className="btn" onClick={()=>{setEditingTitle(editingTitle===title.id?null:title.id);setNewChamp("");setNewChamp2("");setNewSince("");}} style={{background:"#1a1a2e",color:"#777",border:"1px solid #252535",fontSize:8,padding:"4px 8px"}}>
                    {editingTitle===title.id?"✕":"CHANGE"}
                  </button>
                  {confirmDeleteTitle===title.id ? (
                    <div style={{display:"flex",gap:3}}>
                      <button className="btn" onClick={()=>{deleteAnyTitle(title.id);setConfirmDeleteTitle(null);}} style={{background:"#3a0a0a",color:"#ff6666",border:"1px solid #ff444433",fontSize:8,padding:"3px 6px"}}>YES</button>
                      <button className="btn" onClick={()=>setConfirmDeleteTitle(null)} style={{background:"#1a1a2e",color:"#888",border:"1px solid #252535",fontSize:8,padding:"3px 6px"}}>NO</button>
                    </div>
                  ) : (
                    <button className="btn" onClick={()=>setConfirmDeleteTitle(title.id)} style={{background:"transparent",color:"#ff444455",border:"1px solid #ff444422",fontSize:8,padding:"4px 6px"}}>✕</button>
                  )}
                </div>
              </div>

              {editingTitle===title.id&&(
                <div style={{background:"#0a0c18",borderTop:`1px solid ${title.color}18`,padding:"11px 14px"}}>
                  <div style={{fontSize:8,letterSpacing:2,color:"#444",marginBottom:7}}>NEW CHAMPION</div>
                  {title.id==="tagteam"?(<><WrestlerPicker label="PARTNER 1" value={newChamp} onSelect={setNewChamp} accentColor={title.color} {...PP} /><WrestlerPicker label="PARTNER 2" value={newChamp2} onSelect={setNewChamp2} accentColor={title.color} {...PP} /></>):(<WrestlerPicker label="CHAMPION" value={newChamp} onSelect={setNewChamp} accentColor={title.color} {...PP} />)}
                  <input className="inp" placeholder="Won on (e.g. Dynamite, Jan 1)..." value={newSince} onChange={e=>setNewSince(e.target.value)} style={{marginBottom:9,marginTop:4}} />
                  <button className="btn" onClick={()=>changeChampion(title.id)} style={{background:title.color,color:"#000",fontSize:10,padding:"6px 14px",fontWeight:900,border:"none"}}>✓ CONFIRM</button>
                </div>
              )}

              <div style={{padding:"8px 14px",borderTop:`1px solid ${title.color}11`}}>
                <div style={{fontSize:8,color:"#555",letterSpacing:2,marginBottom:6}}>#1 CONTENDER</div>
                {editingContender===title.id ? (
                  <div>
                    <WrestlerPicker label={null} value={contenders[title.id]} onSelect={v=>setContenders(p=>({...p,[title.id]:v}))} accentColor={title.color} {...PP} />
                    <button className="btn" onClick={()=>setEditingContender(null)} style={{background:"#1a3a1a",color:"#55ff88",border:"none",fontSize:9,padding:"5px 12px",marginTop:2}}>✓ DONE</button>
                  </div>
                ) : (
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{flex:1,fontSize:14,fontWeight:700,color:contenders[title.id]?title.color:"#333",display:"flex",alignItems:"center",gap:6}}>{contenders[title.id]?<><C1Badge style={{fontSize:10,padding:"2px 5px"}} />{contenders[title.id]}</>:"None set"}</div>
                    <button className="btn" onClick={()=>setEditingContender(title.id)} style={{background:"#1a1a2e",color:"#777",border:"1px solid #252535",fontSize:8,padding:"4px 8px",flexShrink:0}}>{contenders[title.id]?"CHANGE":"SET"}</button>
                    {contenders[title.id]&&<button className="btn" onClick={()=>setContenders(p=>({...p,[title.id]:""}))} style={{background:"transparent",color:"#ff444455",border:"1px solid #ff444422",fontSize:8,padding:"4px 6px"}}>✕</button>}
                  </div>
                )}
              </div>

              {hist.length>0&&(
                <div style={{borderTop:`1px solid ${title.color}11`}}>
                  <button className="btn" onClick={()=>setExpandTitleHistory(p=>({...p,[title.id]:!p[title.id]}))} style={{width:"100%",background:"transparent",color:"#444",border:"none",fontSize:8,letterSpacing:2,padding:"8px 14px",textAlign:"left"}}>
                    {showHist?"▼":"▶"} TITLE HISTORY ({hist.length})
                  </button>
                  {showHist&&(
                    <div style={{padding:"0 14px 12px"}}>
                      {hist.map((h,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5,borderBottom:"1px solid #1a1a2e",paddingBottom:5}}>
                          <span style={{fontSize:9,color:"#2a2a4a",width:14,textAlign:"right",flexShrink:0}}>{hist.length-i}</span>
                          <span style={{fontSize:12,color:"#888",flex:1,fontWeight:600}}>{h.holder}</span>
                          <div style={{textAlign:"right"}}>{h.since&&<div style={{fontSize:8,color:"#555"}}>Won: {h.since}</div>}{h.lost&&h.lost!=="—"&&<div style={{fontSize:8,color:"#444"}}>Lost: {h.lost}</div>}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
