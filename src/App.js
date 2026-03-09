import { useState, useEffect, useRef } from "react";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

const MEMES = [
  {q:"Why do programmers prefer dark mode?",a:"Because light attracts bugs! 🐛"},
  {q:"A SQL query walks into a bar...",a:"...asks two tables: 'Can I JOIN you?' 🍺"},
  {q:"Why do Java devs wear glasses?",a:"Because they don't C# 👓"},
  {q:"How do you comfort a JavaScript bug?",a:"You console it 😂"},
  {q:"Why did the student eat his homework?",a:"Teacher said it was a piece of cake! 🎂"},
  {q:"What do you call a sleeping dinosaur?",a:"A dino-snore 😴"},
  {q:"Why can't your nose be 12 inches long?",a:"Because then it'd be a foot! 👃"},
  {q:"Why did the math book look sad?",a:"Because it had too many problems 📚"},
  {q:"What do you call fake spaghetti?",a:"An impasta! 🍝"},
  {q:"Why don't scientists trust atoms?",a:"Because they make up everything! ⚛️"},
  {q:"What do you call cheese that isn't yours?",a:"Nacho cheese! 🧀"},
  {q:"Why did the scarecrow win an award?",a:"He was outstanding in his field! 🌾"},
  {q:"What's a computer's favorite snack?",a:"Microchips! 💻"},
  {q:"Why did the developer quit?",a:"Because they didn't get arrays! 😂"},
  {q:"What's a ghost's favorite programming language?",a:"BOO-lean! 👻"},
  {q:"Why do programmers mix up Halloween and Christmas?",a:"Because Oct 31 = Dec 25! 🎃"},
  {q:"A programmer's partner: 'get milk, if eggs available get 6'",a:"They came back with 6 jugs of milk! 🥛"},
  {q:"Why was the JS developer sad?",a:"They didn't Node how to Express themselves 😢"},
  {q:"What did the ocean say to the beach?",a:"Nothing, it just waved! 🌊"},
  {q:"Why do cows wear bells?",a:"Because their horns don't work! 🐄"},
  {q:"Why can't Elsa have a balloon?",a:"Because she'll let it go! 🎈"},
  {q:"What do you call a fish without eyes?",a:"A fsh! 🐟"},
  {q:"Why did the bicycle fall over?",a:"Because it was two-tired! 🚲"},
  {q:"What do you call a bear with no teeth?",a:"A gummy bear! 🐻"},
  {q:"Why did the tomato turn red?",a:"Because it saw the salad dressing! 🍅"},
  {q:"What do you call a sad coffee?",a:"A depresso! ☕"},
  {q:"Why did the cookie go to the doctor?",a:"Because it was feeling crummy! 🍪"},
  {q:"Why don't eggs tell jokes?",a:"They'd crack each other up! 🥚"},
  {q:"What do you call a cold dog?",a:"A chilli dog! 🌭"},
  {q:"What do you call a cow in an earthquake?",a:"A milkshake! 🐮"},
  {q:"Why did the student bring a ladder to school?",a:"Because it was high school! 🏫"},
  {q:"Why did the music teacher need a ladder?",a:"To reach the high notes! 🎵"},
  {q:"Why did the clock get kicked out of school?",a:"It tocked too much! ⏰"},
  {q:"Why did the math teacher open a bakery?",a:"Because he knew how to make pi! 🥧"},
  {q:"What do you call a dinosaur that crashes their car?",a:"Tyrannosaurus wrecks! 🦕"},
  {q:"What do you call a pig that does karate?",a:"A pork chop! 🥋"},
  {q:"What do you get when you cross a snowman and a vampire?",a:"Frostbite! ❄️"},
  {q:"What do you call a lazy kangaroo?",a:"A pouch potato! 🦘"},
  {q:"What do you call a singing computer?",a:"A Dell! 💻"},
  {q:"What's brown and sticky?",a:"A stick! 🪵"},
  {q:"How do you make a tissue dance?",a:"Put a little boogie in it! 💃"},
  {q:"What do you call a fish that wears a crown?",a:"King of the sea! 👑🐟"},
  {q:"Why did the phone go to school?",a:"To improve its call-culus! 📱"},
  {q:"What do you call a boomerang that won't come back?",a:"A stick! 🪃"},
  {q:"Why did the invisible man turn down the job?",a:"He couldn't see himself doing it! 👻"},
  {q:"What do you call a man with no nose?",a:"Nobody knows! 👃"},
  {q:"Why did the golfer bring extra pants?",a:"In case he got a hole in one! ⛳"},
  {q:"What do you call a cow with no legs?",a:"Ground beef! 🐄"},
  {q:"Why did the programmer go broke?",a:"Because he used up all his cache! 💸"},
  {q:"What do you call a factory that makes okay products?",a:"A satisfactory! 🏭"},
];

const LOFI_TRACKS = [
  {title:"Lofi Hip Hop Radio",ytId:"jfKfPfyJRdk",emoji:"🎵"},
  // {title:"Chill Study Beats",ytId:"5qap5aO4i9A",emoji:"📚"},
  {title:"Late Night Lofi",ytId:"lTRiuFIWV54",emoji:"🌙"},
  // {title:"Lofi Coding Vibes",ytId:"rUxyKA_-grg",emoji:"💻"},
];

const COLOR_THEMES = {
  blue:   {bg:"#1e3a5f",accent:"#4a9eff",tag:"#0a2540",name:"🌊 Ocean"},
  green:  {bg:"#1a3a2a",accent:"#3ecf8e",tag:"#0d2318",name:"🌲 Forest"},
  orange: {bg:"#2d2416",accent:"#f5a623",tag:"#1a1208",name:"🌅 Sunset"},
  pink:   {bg:"#3a1a2e",accent:"#d96bb0",tag:"#210f1a",name:"🌸 Cherry"},
  purple: {bg:"#2a1a4a",accent:"#a855f7",tag:"#1a0d3a",name:"🔮 Galaxy"},
  red:    {bg:"#3a1a1a",accent:"#ef4444",tag:"#2a0d0d",name:"🔥 Fire"},
  teal:   {bg:"#1a3a3a",accent:"#14b8a6",tag:"#0d2a2a",name:"🌿 Mint"},
  gold:   {bg:"#3a3010",accent:"#eab308",tag:"#2a2008",name:"⭐ Gold"},
};

const BASE_SESSIONS = [
  {id:1,label:"📚 Study Session 1",colorKey:"blue",startH:13,endH:15,message:"Time to hit the books! 📚 Focus up!",tasks:["Read chapter","Take notes","Review flashcards"]},
  {id:2,label:"💻 Coding Session 1",colorKey:"green",startH:15,endH:16.5,message:"It's coding time! 💻 Start building!",tasks:["Solve problems","Work on project","Read docs"]},
  {id:3,label:"☕ Break",colorKey:"orange",startH:16.5,endH:17,message:"You've earned it! ☕ Relax a bit!",tasks:["Stretch","Drink water","Step outside"]},
  {id:4,label:"📚 Study Session 2",colorKey:"blue",startH:17,endH:19,message:"Back to studying! 📚 You're crushing it!",tasks:["Practice problems","Revise notes","Quiz yourself"]},
  {id:5,label:"🍽️ Dinner Break",colorKey:"orange",startH:19,endH:19.5,message:"Dinner time! 🍽️ Eat well & recharge!",tasks:["Have dinner","Rest eyes","Light walk"]},
  {id:6,label:"💻 Coding Session 2",colorKey:"green",startH:19.5,endH:21,message:"Code time again! 💻 Let's crush it!",tasks:["Work on project","Debug","Push to GitHub"]},
  {id:7,label:"🎸 Guitar Practice",colorKey:"pink",startH:21,endH:22,message:"Guitar time! 🎸 Play your heart out!",tasks:["Warm up scales","Practice a song","Free play"]},
];

const QUOTES = [
  "The secret of getting ahead is getting started. – Mark Twain",
  "It always seems impossible until it's done. – Nelson Mandela",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "The expert in anything was once a beginner.",
  "Don't stop when you're tired. Stop when you're done.",
  "Dream it. Wish it. Do it. 💪",
];

const DARK  = {bg:"#0d0d0f",card:"#161618",text:"#f0ede6",subtext:"#888",border:"#2a2a2e"};
const LIGHT = {bg:"#f0eff5",card:"#ffffff",text:"#1a1a1a",subtext:"#666",border:"#e0e0e0"};
const PRIORITY_COLOR = {high:"#ef4444",medium:"#f5a623",low:"#3ecf8e"};
const PRIORITY_LABEL = {high:"🔴 High",medium:"🟡 Medium",low:"🟢 Low"};

function toTime(h){const hh=Math.floor(h),mm=Math.round((h-hh)*60),ap=hh>=12?"PM":"AM",dh=hh%12||12;return `${dh}:${mm.toString().padStart(2,"0")} ${ap}`;}
function playBeep(){try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);osc.frequency.value=520;osc.type="sine";gain.gain.setValueAtTime(0.4,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+1);osc.start(ctx.currentTime);osc.stop(ctx.currentTime+1);}catch(e){}}
async function callClaude(messages,system=""){try{const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system,messages})});const data=await res.json();return data.content?.map(b=>b.text||"").join("")||"Sorry, I couldn't respond.";}catch(e){return "AI unavailable right now.";}}

/* eslint-disable react-hooks/exhaustive-deps */
export default function FocusFlow() {
  const todayName = DAYS[new Date().getDay()===0?6:new Date().getDay()-1];
  const [dark,setDark]           = useState(true);
  const [selectedDay,setSelectedDay] = useState(todayName);
  const [now,setNow]             = useState(new Date());
  const [blink,setBlink]         = useState(true);
  const [expanded,setExpanded]   = useState(null);
  const [meme,setMeme]           = useState(null);
  const [checkedTasks,setCheckedTasks] = useState({});
  const [notifEnabled,setNotifEnabled] = useState(false);
  const [focusMode,setFocusMode] = useState(false);
  const [schedules,setSchedules] = useState(()=>{const s={};DAYS.forEach(d=>s[d]=BASE_SESSIONS.map(x=>({...x,tasks:[...x.tasks]})));return s;});
  const [editingId,setEditingId] = useState(null);
  const [editForm,setEditForm]   = useState({});
  const [showAddForm,setShowAddForm] = useState(false);
  const [addForm,setAddForm]     = useState({label:"",colorKey:"blue",startH:13,endH:14,message:"",tasks:""});
  const [dragIdx,setDragIdx]     = useState(null);
  const [dragOverIdx,setDragOverIdx] = useState(null);
  const [waterCount,setWaterCount] = useState(0);
  const [waterReminder,setWaterReminder] = useState(false);
  const [showMusic,setShowMusic] = useState(false);
  const [currentTrack,setCurrentTrack] = useState(null);
  const [showTomorrow,setShowTomorrow] = useState(false);
  const [tomorrowTasks,setTomorrowTasks] = useState([""]);
  const [tomorrowNote,setTomorrowNote] = useState("");
  const [aiPanel,setAiPanel]     = useState(null);
  const [chatMessages,setChatMessages] = useState([{role:"assistant",content:"Hi! 👋 I'm your AI Study Assistant. Ask me anything about studying, coding or guitar!"}]);
  const [chatInput,setChatInput] = useState("");
  const [chatLoading,setChatLoading] = useState(false);
  const [coachMessages,setCoachMessages] = useState([{role:"assistant",content:"Hey! 🎯 I'm your motivational coach. Tell me how your day is going!"}]);
  const [coachInput,setCoachInput] = useState("");
  const [coachLoading,setCoachLoading] = useState(false);
  const [sessionTip,setSessionTip] = useState("");
  const [tipLoading,setTipLoading] = useState(false);
  const [generatingTasks,setGeneratingTasks] = useState(null);
  const [distractAttempts,setDistractAttempts] = useState([]);
  const [showDistractionWarning,setShowDistractionWarning] = useState(false);
  const [showBlockGuide,setShowBlockGuide] = useState(false);
  const [shameSeconds,setShameSeconds] = useState(0);
  // ── To-Do List ──
  const [showTodo,setShowTodo]   = useState(false);
  const [todos,setTodos]         = useState([]);
  const [todoInput,setTodoInput] = useState("");
  const [todoPriority,setTodoPriority] = useState("medium");
  const [todoDue,setTodoDue]     = useState("");

  const chatEndRef   = useRef(null);
  const coachEndRef  = useRef(null);
  const lastNotifRef = useRef(null);
  const lastWaterRef = useRef(Date.now());
  const shameRef     = useRef(null);

  const quote    = QUOTES[new Date().getDay()%QUOTES.length];
  const T        = dark?DARK:LIGHT;
  const hours    = now.getHours()+now.getMinutes()/60;
  const sessions = schedules[selectedDay];
  const currentIdx = sessions.findIndex(s=>hours>=s.startH&&hours<s.endH);
  const current  = sessions[currentIdx];
  const next     = sessions[currentIdx+1]||sessions.find(s=>hours<s.startH);
  const progress = Math.min(100,Math.max(0,((hours-13)/(22-13))*100));
  const getColor = s=>COLOR_THEMES[s.colorKey]||COLOR_THEMES.blue;

  useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t);},[]);
  useEffect(()=>{const t=setInterval(()=>setBlink(b=>!b),800);return()=>clearInterval(t);},[]);
  useEffect(()=>{let timeout;const schedule=()=>{timeout=setTimeout(()=>{setMeme(MEMES[Math.floor(Math.random()*MEMES.length)]);schedule();},Math.random()*50000+40000);};schedule();return()=>clearTimeout(timeout);},[]);
  useEffect(()=>{const t=setInterval(()=>{if(Date.now()-lastWaterRef.current>=30*60*1000){setWaterReminder(true);lastWaterRef.current=Date.now();}},60000);return()=>clearInterval(t);},[]);
  useEffect(()=>{chatEndRef.current?.scrollIntoView({behavior:"smooth"});},[chatMessages]);
  useEffect(()=>{coachEndRef.current?.scrollIntoView({behavior:"smooth"});},[coachMessages]);
  useEffect(()=>{
    if(current){
      setSessionTip("");setTipLoading(true);
      callClaude([{role:"user",content:`I'm in: "${current.label}" (${toTime(current.startH)}-${toTime(current.endH)}). Give ONE sharp specific tip. Max 2 sentences. Be direct and energetic!`}])
        .then(tip=>{setSessionTip(tip);setTipLoading(false);}).catch(()=>setTipLoading(false));
    }
  },[current?.id]);
  useEffect(()=>{
    const h=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
    const curr=sessions.find(s=>h>=s.startH&&h<s.endH);
    if(curr&&curr.id!==lastNotifRef.current&&(h-curr.startH)*60<1){
      playBeep();
      if(notifEnabled&&Notification.permission==="granted")new Notification("⏰ "+curr.label,{body:curr.message});
      lastNotifRef.current=curr.id;
    }
  },[now]);
  useEffect(()=>{
    const handleVisibility=()=>{
      if(document.hidden&&current){
        setShowDistractionWarning(true);
        setDistractAttempts(p=>[...p,{time:new Date().toLocaleTimeString(),session:current?.label||"Session"}]);
        setShameSeconds(0);
        shameRef.current=setInterval(()=>setShameSeconds(s=>s+1),1000);
      } else {
        if(shameRef.current){clearInterval(shameRef.current);shameRef.current=null;}
      }
    };
    document.addEventListener("visibilitychange",handleVisibility);
    return()=>{document.removeEventListener("visibilitychange",handleVisibility);if(shameRef.current)clearInterval(shameRef.current);};
  },[current]);
  useEffect(()=>{
    const handleLeave=e=>{if(current){e.preventDefault();e.returnValue="";}};
    window.addEventListener("beforeunload",handleLeave);
    return()=>window.removeEventListener("beforeunload",handleLeave);
  },[current]);

  const formatTime=d=>{let h=d.getHours(),m=d.getMinutes(),s=d.getSeconds();const ap=h>=12?"PM":"AM";h=h%12||12;return `${h}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")} ${ap}`;};
  const getLeft=()=>{if(!current)return null;const mins=Math.round((current.endH-hours)*60);const h=Math.floor(mins/60),m=mins%60;return h>0?`${h}h ${m}m left`:`${m} min left`;};
  const toggleTask=(sid,ti)=>{const k=`${sid}-${ti}`;setCheckedTasks(p=>({...p,[k]:!p[k]}));};
  const openEdit=s=>{setEditingId(s.id);setEditForm({label:s.label,startH:s.startH,endH:s.endH,message:s.message,tasks:[...s.tasks],colorKey:s.colorKey||"blue"});};
  const saveEdit=()=>{setSchedules(prev=>({...prev,[selectedDay]:prev[selectedDay].map(s=>s.id===editingId?{...s,...editForm,startH:+editForm.startH,endH:+editForm.endH,tasks:Array.isArray(editForm.tasks)?editForm.tasks:editForm.tasks.split("\n").filter(Boolean)}:s)}));setEditingId(null);};
  const deleteSession=id=>setSchedules(prev=>({...prev,[selectedDay]:prev[selectedDay].filter(s=>s.id!==id)}));
  const addSession=()=>{const ns={id:Date.now(),label:addForm.label||"New Session",colorKey:addForm.colorKey,startH:+addForm.startH,endH:+addForm.endH,message:addForm.message||`Time for ${addForm.label}!`,tasks:addForm.tasks?addForm.tasks.split("\n").filter(Boolean):["Task 1","Task 2"]};setSchedules(prev=>({...prev,[selectedDay]:[...prev[selectedDay],ns].sort((a,b)=>a.startH-b.startH)}));setShowAddForm(false);setAddForm({label:"",colorKey:"blue",startH:13,endH:14,message:"",tasks:""});};
  const handleDragStart=i=>setDragIdx(i);
  const handleDragOver=(e,i)=>{e.preventDefault();setDragOverIdx(i);};
  const handleDrop=i=>{if(dragIdx===null)return;const ns=[...sessions];const[moved]=ns.splice(dragIdx,1);ns.splice(i,0,moved);setSchedules(prev=>({...prev,[selectedDay]:ns}));setDragIdx(null);setDragOverIdx(null);};
  const requestNotif=async()=>{const p=await Notification.requestPermission();setNotifEnabled(p==="granted");};
  const sendChat=async()=>{if(!chatInput.trim()||chatLoading)return;const userMsg={role:"user",content:chatInput};setChatMessages(p=>[...p,userMsg]);setChatInput("");setChatLoading(true);const reply=await callClaude([...chatMessages,userMsg],"You are a helpful friendly AI Study Assistant in FocusFlow, a student timetable app made by Ansh. Help with studying, coding, guitar. Be concise and encouraging. Use emojis occasionally.");setChatMessages(p=>[...p,{role:"assistant",content:reply}]);setChatLoading(false);};
  const sendCoach=async()=>{if(!coachInput.trim()||coachLoading)return;const done=Object.values(checkedTasks).filter(Boolean).length,total=sessions.reduce((a,s)=>a+s.tasks.length,0);const userMsg={role:"user",content:coachInput};setCoachMessages(p=>[...p,userMsg]);setCoachInput("");setCoachLoading(true);const reply=await callClaude([...coachMessages,userMsg],`You are an energetic motivational coach in FocusFlow by Ansh. Student: ${done}/${total} tasks done, ${Math.round(progress)}% of day complete. Current: ${current?.label||"None"}. Be encouraging, punchy, short. Use emojis.`);setCoachMessages(p=>[...p,{role:"assistant",content:reply}]);setCoachLoading(false);};
  const generateTasks=async sid=>{const s=sessions.find(x=>x.id===sid);if(!s)return;setGeneratingTasks(sid);const reply=await callClaude([{role:"user",content:`Generate exactly 4 specific actionable tasks for: "${s.label}". Return ONLY a JSON array of 4 short strings. Example: ["Task 1","Task 2","Task 3","Task 4"]`}]);try{const tasks=JSON.parse(reply.replace(/```json|```/g,"").trim());if(Array.isArray(tasks))setSchedules(prev=>({...prev,[selectedDay]:prev[selectedDay].map(x=>x.id===sid?{...x,tasks:tasks.slice(0,4)}:x)}));}catch(e){}setGeneratingTasks(null);};
  const addTodo=()=>{if(!todoInput.trim())return;setTodos(p=>[...p,{id:Date.now(),text:todoInput,priority:todoPriority,due:todoDue,done:false,fromTomorrow:false}]);setTodoInput("");setTodoDue("");};

  const btn=(label,active,color,onClick,title="")=>(
    <button onClick={onClick} title={title} style={{background:active?`${color}22`:T.card,border:`1px solid ${active?color:T.border}`,borderRadius:20,padding:"5px 10px",cursor:"pointer",color:active?color:T.text,fontSize:11,fontWeight:active?700:400,transition:"all 0.2s"}}>{label}</button>
  );

  // ── Focus Mode ──
  if(focusMode&&current){
    const cl=getColor(current);
    return(
      <div style={{minHeight:"100vh",background:cl.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"Georgia,serif"}}>
        <div style={{fontSize:10,letterSpacing:5,color:cl.accent,textTransform:"uppercase",marginBottom:10,opacity:blink?1:0.3,transition:"opacity 0.3s"}}>● FOCUS MODE</div>
        <div style={{fontSize:24,fontWeight:700,color:"#f0ede6",textAlign:"center",marginBottom:10}}>{current.label}</div>
        <div style={{fontSize:48,fontWeight:700,color:cl.accent,fontFamily:"monospace",marginBottom:6}}>{formatTime(now)}</div>
        <div style={{fontSize:15,color:"#aaa",marginBottom:18}}>⏱ {getLeft()}</div>
        <div style={{fontSize:16,color:"#e0ddd6",textAlign:"center",marginBottom:24,fontStyle:"italic",maxWidth:300}}>{current.message}</div>
        <div style={{display:"flex",flexDirection:"column",gap:8,width:"100%",maxWidth:300,marginBottom:28}}>
          {current.tasks.map((task,ti)=>{const checked=checkedTasks[`${current.id}-${ti}`];return(
            <div key={ti} onClick={()=>toggleTask(current.id,ti)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:checked?`${cl.accent}22`:"rgba(255,255,255,0.06)",borderRadius:10,cursor:"pointer",border:`1px solid ${checked?cl.accent:"transparent"}`}}>
              <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${cl.accent}`,background:checked?cl.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{checked&&<span style={{color:"#000",fontSize:11,fontWeight:700}}>✓</span>}</div>
              <span style={{color:checked?cl.accent:"#e0ddd6",fontSize:14,textDecoration:checked?"line-through":"none"}}>{task}</span>
            </div>
          );})}
        </div>
        <button onClick={()=>setFocusMode(false)} style={{background:"rgba(255,255,255,0.08)",border:`1px solid ${cl.accent}`,borderRadius:20,padding:"10px 28px",color:cl.accent,cursor:"pointer",fontSize:14,fontWeight:600}}>✕ Exit Focus Mode</button>
        <div style={{marginTop:20,color:"rgba(255,255,255,0.2)",fontSize:10}}>⏰ FocusFlow by Ansh</div>
      </div>
    );
  }

  return(
    <div style={{minHeight:"100vh",background:T.bg,fontFamily:"Georgia,serif",padding:"20px 12px",display:"flex",flexDirection:"column",alignItems:"center",transition:"background 0.3s"}}>

      {/* 😤 Distraction Warning */}
      {showDistractionWarning&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:3000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#1a0a0a",border:"2px solid #ef4444",borderRadius:24,padding:28,maxWidth:360,width:"100%",textAlign:"center",boxShadow:"0 0 60px #ef444444"}}>
            <div style={{fontSize:50,marginBottom:8}}>😤</div>
            <div style={{color:"#ef4444",fontSize:10,letterSpacing:4,textTransform:"uppercase",marginBottom:8}}>Distraction Alert!</div>
            <div style={{color:"#f0ede6",fontSize:20,fontWeight:700,marginBottom:6}}>Hey! You left the page!</div>
            <div style={{color:"#aaa",fontSize:13,marginBottom:14}}>You're supposed to be doing:<br/><span style={{color:"#ef4444",fontWeight:700}}>{current?.label||"your work"}</span></div>
            <div style={{background:"#2a0a0a",borderRadius:12,padding:"10px 16px",marginBottom:16,border:"1px solid #ef444433"}}>
              <div style={{color:"#ef4444",fontSize:32,fontWeight:700,fontFamily:"monospace"}}>{shameSeconds}s</div>
              <div style={{color:"#888",fontSize:11}}>wasted so far 😬</div>
            </div>
            <div style={{color:"#aaa",fontSize:12,marginBottom:14}}>Distracted <span style={{color:"#ef4444",fontWeight:700}}>{distractAttempts.length}x</span> today</div>
            <button onClick={()=>{setShowDistractionWarning(false);if(shameRef.current){clearInterval(shameRef.current);shameRef.current=null;}setShameSeconds(0);}} style={{width:"100%",padding:"12px",background:"linear-gradient(135deg,#ef4444,#dc2626)",border:"none",borderRadius:14,color:"#fff",fontWeight:700,fontSize:15,cursor:"pointer",marginBottom:8}}>😤 Back to Work!</button>
            <button onClick={()=>{setShowDistractionWarning(false);setShowBlockGuide(true);}} style={{width:"100%",padding:"9px",background:"transparent",border:"1px solid #ef4444",borderRadius:14,color:"#ef4444",fontWeight:600,fontSize:12,cursor:"pointer"}}>🛡️ Help me block distractions</button>
          </div>
        </div>
      )}

      {/* 🛡️ Block Guide */}
      {showBlockGuide&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:2500,display:"flex",alignItems:"center",justifyContent:"center",padding:16,overflowY:"auto"}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:24,padding:22,maxWidth:420,width:"100%",maxHeight:"90vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <h3 style={{color:T.text,margin:0,fontSize:16}}>🛡️ Block Distractions for Real</h3>
              <button onClick={()=>setShowBlockGuide(false)} style={{background:"transparent",border:"none",color:T.subtext,fontSize:20,cursor:"pointer"}}>✕</button>
            </div>
            {[
              {platform:"🌐 Chrome/Edge (PC)",tool:"BlockSite Extension",steps:["Go to Chrome Web Store","Search 'BlockSite'","Click Add to Chrome","Add: instagram.com, tiktok.com"],link:"https://chrome.google.com/webstore/detail/blocksite/eiimnmioipafcokbfikbljfdeojpcgbh",btn:"Get BlockSite"},
              {platform:"📱 Android",tool:"Digital Wellbeing",steps:["Settings → Digital Wellbeing","Tap Dashboard","Find app → Set timer to 1 min","Done!"],link:"https://play.google.com/store/apps/details?id=com.google.android.apps.wellbeing",btn:"Open Play Store"},
              {platform:"🍎 iPhone",tool:"Screen Time",steps:["Settings → Screen Time","App Limits → Add Limit","Select apps → Set 1 min","Confirm with passcode"],link:"https://support.apple.com/en-us/HT208982",btn:"Learn More"},
              {platform:"💻 Windows",tool:"Cold Turkey",steps:["Download Cold Turkey","Add distracting sites","Set block schedule","Can't unblock until done!"],link:"https://getcoldturkey.com",btn:"Get Cold Turkey"},
            ].map((item,i)=>(
              <div key={i} style={{background:T.bg,borderRadius:14,padding:"12px 14px",marginBottom:8,border:`1px solid ${T.border}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div>
                    <div style={{color:T.text,fontWeight:700,fontSize:13}}>{item.platform}</div>
                    <div style={{color:"#4a9eff",fontSize:11}}>{item.tool}</div>
                  </div>
                  <a href={item.link} target="_blank" rel="noreferrer" style={{background:"#4a9eff",borderRadius:8,padding:"3px 9px",color:"#fff",fontSize:10,fontWeight:700,textDecoration:"none"}}>{item.btn} →</a>
                </div>
                {item.steps.map((step,j)=>(
                  <div key={j} style={{display:"flex",gap:6,marginBottom:2}}>
                    <span style={{color:"#4a9eff",fontWeight:700,fontSize:10,flexShrink:0}}>{j+1}.</span>
                    <span style={{color:T.subtext,fontSize:10}}>{step}</span>
                  </div>
                ))}
              </div>
            ))}
            <button onClick={()=>setShowBlockGuide(false)} style={{width:"100%",padding:10,background:"#4a9eff",border:"none",borderRadius:12,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:13}}>Got it! Let's Focus 💪</button>
          </div>
        </div>
      )}

      {/* 📌 To-Do Panel */}
      {showTodo&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:24,padding:22,width:"100%",maxWidth:440,maxHeight:"90vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <h3 style={{color:T.text,margin:0,fontSize:17}}>📌 To-Do List</h3>
              <button onClick={()=>setShowTodo(false)} style={{background:"transparent",border:"none",color:T.subtext,fontSize:20,cursor:"pointer"}}>✕</button>
            </div>

            {/* Add Task */}
            <div style={{background:T.bg,borderRadius:14,padding:14,marginBottom:14,border:`1px solid ${T.border}`}}>
              <input value={todoInput} onChange={e=>setTodoInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTodo()} placeholder="Add a new task..." style={{width:"100%",padding:"9px 12px",borderRadius:10,border:`1px solid ${T.border}`,background:T.card,color:T.text,fontSize:13,boxSizing:"border-box",marginBottom:10,outline:"none"}}/>
              <div style={{display:"flex",gap:8,marginBottom:10}}>
                {["high","medium","low"].map(p=>(
                  <button key={p} onClick={()=>setTodoPriority(p)} style={{flex:1,padding:"6px 0",borderRadius:8,border:`2px solid ${todoPriority===p?PRIORITY_COLOR[p]:T.border}`,background:todoPriority===p?`${PRIORITY_COLOR[p]}22`:T.card,color:todoPriority===p?PRIORITY_COLOR[p]:T.subtext,cursor:"pointer",fontSize:11,fontWeight:todoPriority===p?700:400}}>
                    {PRIORITY_LABEL[p]}
                  </button>
                ))}
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>
                <label style={{color:T.subtext,fontSize:11}}>📅 Due:</label>
                <input type="date" value={todoDue} onChange={e=>setTodoDue(e.target.value)} style={{flex:1,padding:"6px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.card,color:T.text,fontSize:12}}/>
              </div>
              <button onClick={addTodo} style={{width:"100%",padding:9,background:"#4a9eff",border:"none",borderRadius:10,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:13}}>+ Add Task</button>
            </div>

            {/* Import from Tomorrow's Plan */}
            {tomorrowTasks.filter(t=>t.trim()).length>0&&(
              <div style={{background:"#1e3a5f22",border:"1px solid #4a9eff33",borderRadius:12,padding:"10px 14px",marginBottom:12}}>
                <div style={{color:"#4a9eff",fontSize:11,fontWeight:700,marginBottom:8}}>📋 Import from Tomorrow's Plan</div>
                {tomorrowTasks.filter(t=>t.trim()).map((t,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                    <span style={{color:T.text,fontSize:12}}>{t}</span>
                    <button onClick={()=>setTodos(p=>[...p,{id:Date.now()+i,text:t,priority:"medium",due:"",done:false,fromTomorrow:true}])} style={{background:"#4a9eff",border:"none",borderRadius:6,padding:"2px 8px",color:"#fff",fontSize:10,cursor:"pointer"}}>Add</button>
                  </div>
                ))}
              </div>
            )}

            {/* Stats */}
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              {["all","high","medium","low"].map(f=>{
                const count=f==="all"?todos.length:todos.filter(t=>t.priority===f).length;
                return(
                  <div key={f} style={{flex:1,background:T.bg,borderRadius:10,padding:"6px 0",textAlign:"center",border:`1px solid ${T.border}`}}>
                    <div style={{color:f==="all"?"#4a9eff":PRIORITY_COLOR[f],fontSize:16,fontWeight:700}}>{count}</div>
                    <div style={{color:T.subtext,fontSize:9,textTransform:"uppercase"}}>{f}</div>
                  </div>
                );
              })}
            </div>

            {/* Task List */}
            {todos.length===0?(
              <div style={{textAlign:"center",color:T.subtext,fontSize:13,padding:20}}>No tasks yet! Add one above 😊</div>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {["high","medium","low"].map(priority=>{
                  const filtered=todos.filter(t=>t.priority===priority);
                  if(filtered.length===0)return null;
                  return(
                    <div key={priority}>
                      <div style={{color:PRIORITY_COLOR[priority],fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:5}}>{PRIORITY_LABEL[priority]}</div>
                      {filtered.map(todo=>(
                        <div key={todo.id} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 12px",background:T.bg,borderRadius:10,marginBottom:5,border:`1px solid ${todo.done?PRIORITY_COLOR[todo.priority]+"33":T.border}`,opacity:todo.done?0.6:1}}>
                          <div onClick={()=>setTodos(p=>p.map(t=>t.id===todo.id?{...t,done:!t.done}:t))} style={{width:18,height:18,borderRadius:5,border:`2px solid ${PRIORITY_COLOR[todo.priority]}`,background:todo.done?PRIORITY_COLOR[todo.priority]:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,cursor:"pointer"}}>
                            {todo.done&&<span style={{color:"#fff",fontSize:10,fontWeight:700}}>✓</span>}
                          </div>
                          <div style={{flex:1}}>
                            <div style={{color:T.text,fontSize:13,textDecoration:todo.done?"line-through":"none"}}>{todo.text}</div>
                            {todo.due&&<div style={{color:T.subtext,fontSize:10}}>📅 Due: {todo.due}</div>}
                            {todo.fromTomorrow&&<div style={{color:"#4a9eff",fontSize:9}}>📋 From Tomorrow's Plan</div>}
                          </div>
                          <button onClick={()=>setTodos(p=>p.filter(t=>t.id!==todo.id))} style={{background:"transparent",border:"none",color:"#ef4444",cursor:"pointer",fontSize:14}}>🗑️</button>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
            {todos.some(t=>t.done)&&(
              <button onClick={()=>setTodos(p=>p.filter(t=>!t.done))} style={{width:"100%",marginTop:12,padding:8,background:"transparent",border:`1px dashed ${T.border}`,borderRadius:10,color:T.subtext,cursor:"pointer",fontSize:12}}>🗑️ Clear completed tasks</button>
            )}
          </div>
        </div>
      )}

      {/* 💧 Water Reminder */}
      {waterReminder&&(
        <div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",zIndex:2000,background:"#1a3a5f",border:"2px solid #4a9eff",borderRadius:18,padding:"16px 22px",textAlign:"center",boxShadow:"0 8px 40px rgba(0,0,0,0.7)",minWidth:240}}>
          <div style={{fontSize:36,marginBottom:6}}>💧</div>
          <div style={{color:"#f0ede6",fontSize:15,fontWeight:700,marginBottom:4}}>Drink Water!</div>
          <div style={{color:"#aaa",fontSize:12,marginBottom:12}}>Stay hydrated — you've been working hard! 💪</div>
          <div style={{display:"flex",gap:8,justifyContent:"center"}}>
            <button onClick={()=>{setWaterReminder(false);setWaterCount(c=>c+1);lastWaterRef.current=Date.now();}} style={{background:"#4a9eff",border:"none",borderRadius:10,padding:"7px 14px",cursor:"pointer",color:"#fff",fontWeight:700,fontSize:12}}>✅ Drank it!</button>
            <button onClick={()=>setWaterReminder(false)} style={{background:"transparent",border:"1px solid #4a9eff",borderRadius:10,padding:"7px 12px",cursor:"pointer",color:"#4a9eff",fontSize:12}}>Later</button>
          </div>
        </div>
      )}

      {/* 😂 Meme */}
      {meme&&(
        <div style={{position:"fixed",top:20,right:20,zIndex:1500,background:"#1a1a2e",border:"2px solid #f5a623",borderRadius:18,padding:"14px 18px",maxWidth:250,boxShadow:"0 8px 40px rgba(0,0,0,0.6)"}}>
          <div style={{color:"#f5a623",fontSize:9,letterSpacing:3,marginBottom:5,textTransform:"uppercase"}}>😂 Random Meme</div>
          <div style={{color:"#f0ede6",fontSize:12,fontWeight:700,marginBottom:5}}>{meme.q}</div>
          <div style={{color:"#aaa",fontSize:11,fontStyle:"italic",marginBottom:10}}>{meme.a}</div>
          <button onClick={()=>setMeme(null)} style={{background:"#f5a623",border:"none",borderRadius:10,padding:"4px 12px",cursor:"pointer",fontSize:11,fontWeight:700}}>😄 lol ok!</button>
        </div>
      )}

      {/* ✏️ Edit Modal */}
      {editingId&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:T.card,borderRadius:20,padding:20,width:"100%",maxWidth:420,border:`1px solid ${T.border}`,maxHeight:"90vh",overflowY:"auto"}}>
            <h3 style={{color:T.text,margin:"0 0 12px",fontSize:16}}>✏️ Edit Session</h3>
            {[{l:"Name",k:"label",t:"text"},{l:"Start Hour (13=1PM)",k:"startH",t:"number"},{l:"End Hour",k:"endH",t:"number"},{l:"Message",k:"message",t:"text"}].map(f=>(
              <div key={f.k} style={{marginBottom:9}}>
                <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:3}}>{f.l}</label>
                <input type={f.t} value={editForm[f.k]||""} onChange={e=>setEditForm(p=>({...p,[f.k]:e.target.value}))} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13,boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{marginBottom:10}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:5}}>🎨 Color</label>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {Object.entries(COLOR_THEMES).map(([key,c])=>(
                  <div key={key} onClick={()=>setEditForm(p=>({...p,colorKey:key}))} title={c.name} style={{width:24,height:24,borderRadius:"50%",background:c.accent,cursor:"pointer",border:editForm.colorKey===key?"3px solid #fff":"3px solid transparent",boxSizing:"border-box"}}/>
                ))}
              </div>
            </div>
            <div style={{marginBottom:14}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:3}}>Tasks (one per line)</label>
              <textarea value={Array.isArray(editForm.tasks)?editForm.tasks.join("\n"):editForm.tasks||""} rows={4} onChange={e=>setEditForm(p=>({...p,tasks:e.target.value.split("\n")}))} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13,boxSizing:"border-box",resize:"vertical"}}/>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={saveEdit} style={{flex:1,padding:9,background:"#4a9eff",border:"none",borderRadius:10,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:13}}>Save ✅</button>
              <button onClick={()=>setEditingId(null)} style={{flex:1,padding:9,background:T.border,border:"none",borderRadius:10,color:T.text,cursor:"pointer",fontSize:13}}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ➕ Add Session */}
      {showAddForm&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:T.card,borderRadius:20,padding:20,width:"100%",maxWidth:420,border:`1px solid ${T.border}`,maxHeight:"90vh",overflowY:"auto"}}>
            <h3 style={{color:T.text,margin:"0 0 12px",fontSize:16}}>➕ Add New Session</h3>
            {[{l:"Session Name",k:"label",t:"text"},{l:"Start Hour (13=1PM)",k:"startH",t:"number"},{l:"End Hour",k:"endH",t:"number"},{l:"Motivational Message",k:"message",t:"text"}].map(f=>(
              <div key={f.k} style={{marginBottom:9}}>
                <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:3}}>{f.l}</label>
                <input type={f.t} value={addForm[f.k]||""} onChange={e=>setAddForm(p=>({...p,[f.k]:e.target.value}))} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13,boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{marginBottom:10}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:5}}>🎨 Color</label>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {Object.entries(COLOR_THEMES).map(([key,c])=>(
                  <div key={key} onClick={()=>setAddForm(p=>({...p,colorKey:key}))} title={c.name} style={{width:24,height:24,borderRadius:"50%",background:c.accent,cursor:"pointer",border:addForm.colorKey===key?"3px solid #fff":"3px solid transparent",boxSizing:"border-box"}}/>
                ))}
              </div>
            </div>
            <div style={{marginBottom:14}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:3}}>Tasks (one per line)</label>
              <textarea value={addForm.tasks||""} rows={3} onChange={e=>setAddForm(p=>({...p,tasks:e.target.value}))} placeholder={"Task 1\nTask 2\nTask 3"} style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13,boxSizing:"border-box",resize:"vertical"}}/>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={addSession} style={{flex:1,padding:9,background:"#3ecf8e",border:"none",borderRadius:10,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:13}}>Add ✅</button>
              <button onClick={()=>setShowAddForm(false)} style={{flex:1,padding:9,background:T.border,border:"none",borderRadius:10,color:T.text,cursor:"pointer",fontSize:13}}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* 📋 Tomorrow's Plan */}
      {showTomorrow&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:T.card,borderRadius:20,padding:20,width:"100%",maxWidth:420,border:`1px solid ${T.border}`,maxHeight:"88vh",overflowY:"auto"}}>
            <h3 style={{color:T.text,margin:"0 0 12px",fontSize:16}}>📋 Tomorrow's Plan</h3>
            <div style={{marginBottom:10}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:3}}>📝 Main Goal</label>
              <textarea value={tomorrowNote} rows={2} onChange={e=>setTomorrowNote(e.target.value)} placeholder="What's the main goal for tomorrow?" style={{width:"100%",padding:"8px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13,boxSizing:"border-box",resize:"vertical"}}/>
            </div>
            <div style={{marginBottom:14}}>
              <label style={{color:T.subtext,fontSize:11,display:"block",marginBottom:7}}>✅ Tasks</label>
              {tomorrowTasks.map((task,i)=>(
                <div key={i} style={{display:"flex",gap:6,marginBottom:7}}>
                  <input value={task} onChange={e=>{const t=[...tomorrowTasks];t[i]=e.target.value;setTomorrowTasks(t);}} placeholder={`Task ${i+1}`} style={{flex:1,padding:"7px 10px",borderRadius:8,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:13}}/>
                  <button onClick={()=>setTomorrowTasks(p=>p.filter((_,j)=>j!==i))} style={{background:"#ef444422",border:"1px solid #ef4444",borderRadius:8,padding:"0 9px",cursor:"pointer",color:"#ef4444",fontSize:13}}>✕</button>
                </div>
              ))}
              <button onClick={()=>setTomorrowTasks(p=>[...p,""])} style={{background:"transparent",border:`1px dashed ${T.border}`,borderRadius:8,padding:7,width:"100%",cursor:"pointer",color:T.subtext,fontSize:12}}>+ Add Task</button>
            </div>
            <button onClick={()=>setShowTomorrow(false)} style={{width:"100%",padding:10,background:"#4a9eff",border:"none",borderRadius:12,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:13}}>Save Plan ✅</button>
          </div>
        </div>
      )}

      {/* 🎵 Music */}
      {showMusic&&(
        <div style={{position:"fixed",bottom:0,left:0,width:"100%",maxWidth:380,background:T.card,border:`1px solid ${T.border}`,borderRadius:"20px 20px 0 0",zIndex:1800,boxShadow:"0 -8px 40px rgba(0,0,0,0.5)",padding:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{color:T.text,fontWeight:700,fontSize:14}}>🎵 Lo-fi Music</div>
            <button onClick={()=>setShowMusic(false)} style={{background:"transparent",border:"none",color:T.subtext,fontSize:18,cursor:"pointer"}}>✕</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:10}}>
            {LOFI_TRACKS.map((track,i)=>(
              <button key={i} onClick={()=>setCurrentTrack(currentTrack===i?null:i)} style={{padding:"8px 12px",borderRadius:10,border:`1px solid ${currentTrack===i?"#4a9eff":T.border}`,background:currentTrack===i?"#4a9eff22":T.bg,color:T.text,cursor:"pointer",textAlign:"left",fontSize:12,fontWeight:currentTrack===i?700:400,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span>{track.emoji} {track.title}</span>
                {currentTrack===i&&<span style={{color:"#4a9eff",fontSize:10}}>▶ Playing</span>}
              </button>
            ))}
          </div>
          {currentTrack!==null&&(
            <div style={{borderRadius:12,overflow:"hidden",border:`1px solid ${T.border}`}}>
              <iframe key={currentTrack} src={`https://www.youtube.com/embed/${LOFI_TRACKS[currentTrack].ytId}?autoplay=1`} width="100%" height="90" style={{display:"block",border:"none"}} allow="autoplay" title="lofi"/>
            </div>
          )}
        </div>
      )}

      {/* 🤖 AI Panel */}
      {aiPanel&&(
        <div style={{position:"fixed",bottom:0,right:0,width:"100%",maxWidth:370,height:"66vh",background:T.card,border:`1px solid ${T.border}`,borderRadius:"20px 20px 0 0",zIndex:1900,display:"flex",flexDirection:"column",boxShadow:"0 -8px 40px rgba(0,0,0,0.5)"}}>
          <div style={{padding:"12px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:aiPanel==="chat"?"#1e3a5f":"#1a3a2a",borderRadius:"20px 20px 0 0"}}>
            <div>
              <div style={{color:"#fff",fontWeight:700,fontSize:13}}>{aiPanel==="chat"?"🤖 AI Study Assistant":"🎯 AI Motivational Coach"}</div>
              <div style={{color:"#aaa",fontSize:10}}>{aiPanel==="chat"?"Ask me anything!":"Let's keep you motivated!"}</div>
            </div>
            <button onClick={()=>setAiPanel(null)} style={{background:"transparent",border:"none",color:"#aaa",fontSize:18,cursor:"pointer"}}>✕</button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:12,display:"flex",flexDirection:"column"}}>
            {(aiPanel==="chat"?chatMessages:coachMessages).map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:7}}>
                <div style={{maxWidth:"80%",padding:"8px 12px",borderRadius:m.role==="user"?"15px 15px 4px 15px":"15px 15px 15px 4px",background:m.role==="user"?"#4a9eff":T.bg,color:m.role==="user"?"#fff":T.text,fontSize:12,lineHeight:1.5,border:`1px solid ${m.role==="user"?"transparent":T.border}`}}>{m.content}</div>
              </div>
            ))}
            {(aiPanel==="chat"?chatLoading:coachLoading)&&<div style={{alignSelf:"flex-start",background:T.bg,border:`1px solid ${T.border}`,borderRadius:14,padding:"7px 12px",color:T.subtext,fontSize:12}}>✨ Thinking...</div>}
            <div ref={aiPanel==="chat"?chatEndRef:coachEndRef}/>
          </div>
          <div style={{padding:"9px 12px",borderTop:`1px solid ${T.border}`,display:"flex",gap:7}}>
            <input value={aiPanel==="chat"?chatInput:coachInput} onChange={e=>aiPanel==="chat"?setChatInput(e.target.value):setCoachInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(aiPanel==="chat"?sendChat():sendCoach())} placeholder={aiPanel==="chat"?"Ask anything...":"How's it going?"} style={{flex:1,padding:"8px 11px",borderRadius:10,border:`1px solid ${T.border}`,background:T.bg,color:T.text,fontSize:12,outline:"none"}}/>
            <button onClick={aiPanel==="chat"?sendChat:sendCoach} style={{background:"#4a9eff",border:"none",borderRadius:10,padding:"8px 13px",color:"#fff",fontWeight:700,cursor:"pointer"}}>→</button>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <div style={{width:"100%",maxWidth:540,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <div>
          <h1 style={{color:T.text,fontSize:20,margin:0,fontWeight:700}}>⏰ FocusFlow</h1>
          <div style={{color:"#4a9eff",fontSize:10,fontWeight:600}}>by Ansh ✨</div>
        </div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",justifyContent:"flex-end"}}>
          {btn(dark?"☀️":"🌙",false,T.border,()=>setDark(d=>!d),"Toggle theme")}
          {btn("🔔",notifEnabled,"#4a9eff",requestNotif,"Notifications")}
          {btn("🎯",focusMode,"#a855f7",()=>current&&setFocusMode(true),"Focus mode")}
          {btn("🎵",showMusic,"#3ecf8e",()=>setShowMusic(m=>!m),"Music")}
          {/* {btn("🤖",aiPanel==="chat","#4a9eff",()=>setAiPanel(p=>p==="chat"?null:"chat"),"AI Chat")} */}
          {/* {btn("💪",aiPanel==="coach","#3ecf8e",()=>setAiPanel(p=>p==="coach"?null:"coach"),"AI Coach")} */}
          {btn("📋",showTomorrow,"#f5a623",()=>setShowTomorrow(t=>!t),"Tomorrow")}
          {btn("🛡️",showBlockGuide,"#ef4444",()=>setShowBlockGuide(b=>!b),"Blocker")}
          {btn("📌",showTodo,"#a855f7",()=>setShowTodo(t=>!t),"To-Do List")}
        </div>
      </div>

      {/* Quote */}
      <div style={{width:"100%",maxWidth:540,background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"8px 14px",marginBottom:8,textAlign:"center"}}>
        <div style={{fontSize:9,letterSpacing:3,color:T.subtext,textTransform:"uppercase",marginBottom:2}}>💬 Today's Quote</div>
        <div style={{color:T.text,fontSize:12,fontStyle:"italic"}}>{quote}</div>
      </div>

      {/* Hydration */}
      <div style={{width:"100%",maxWidth:540,background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"8px 14px",marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{color:T.subtext,fontSize:12}}>💧 Hydration</span>
        <div style={{display:"flex",gap:3,alignItems:"center"}}>
          {Array.from({length:8}).map((_,i)=>(
            <span key={i} onClick={()=>setWaterCount(i<waterCount?i:i+1)} style={{fontSize:14,cursor:"pointer",opacity:i<waterCount?1:0.2}}>💧</span>
          ))}
          <span style={{color:"#4a9eff",fontSize:11,marginLeft:4,fontWeight:700}}>{waterCount}/8</span>
        </div>
      </div>

      {/* Distraction Log */}
      {distractAttempts.length>0&&(
        <div style={{width:"100%",maxWidth:540,background:"#1a0a0a",border:"1px solid #ef444433",borderRadius:12,padding:"8px 14px",marginBottom:8}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
            <div style={{color:"#ef4444",fontSize:11,fontWeight:700}}>😬 Distraction Log ({distractAttempts.length}x today)</div>
            <button onClick={()=>setDistractAttempts([])} style={{background:"transparent",border:"none",color:"#666",fontSize:10,cursor:"pointer"}}>Clear</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:2,maxHeight:70,overflowY:"auto"}}>
            {distractAttempts.slice(-5).reverse().map((d,i)=>(
              <div key={i} style={{display:"flex",gap:7,alignItems:"center"}}>
                <span style={{color:"#ef4444",fontSize:9,fontFamily:"monospace"}}>{d.time}</span>
                <span style={{color:"#666",fontSize:9}}>got distracted during</span>
                <span style={{color:"#aaa",fontSize:9}}>{d.session}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day Tabs */}
      <div style={{width:"100%",maxWidth:540,display:"flex",gap:4,marginBottom:10,overflowX:"auto",paddingBottom:2}}>
        {DAYS.map(d=>(
          <button key={d} onClick={()=>setSelectedDay(d)} style={{flex:"0 0 auto",padding:"5px 9px",borderRadius:20,border:"none",cursor:"pointer",fontSize:10,fontWeight:600,background:selectedDay===d?"#4a9eff":T.card,color:selectedDay===d?"#fff":T.subtext,outline:d===todayName?"2px solid #4a9eff55":"none"}}>
            {d.slice(0,3)}{d===todayName?" 📍":""}
          </button>
        ))}
      </div>

      {/* Clock */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:"10px 24px",marginBottom:10,textAlign:"center"}}>
        <div style={{fontSize:9,letterSpacing:5,color:T.subtext,textTransform:"uppercase",marginBottom:3}}>Current Time</div>
        <div style={{fontSize:28,fontWeight:700,color:T.text,fontFamily:"monospace",letterSpacing:2}}>{formatTime(now)}</div>
      </div>

      {/* Progress Bar */}
      <div style={{width:"100%",maxWidth:540,marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
          <span style={{color:T.subtext,fontSize:11}}>📊 Day Progress (1PM–10PM)</span>
          <span style={{color:"#4a9eff",fontSize:11,fontWeight:700}}>{Math.round(progress)}%</span>
        </div>
        <div style={{background:T.card,borderRadius:20,height:9,overflow:"hidden",border:`1px solid ${T.border}`}}>
          <div style={{width:`${progress}%`,height:"100%",background:"linear-gradient(90deg,#4a9eff,#3ecf8e,#d96bb0)",borderRadius:20,transition:"width 1s linear"}}/>
        </div>
      </div>

      {/* Current Session Banner */}
      {current?(
        <div style={{width:"100%",maxWidth:540,background:getColor(current).bg,border:`2px solid ${getColor(current).accent}`,borderRadius:16,padding:"14px 16px",marginBottom:10,boxShadow:`0 0 28px ${getColor(current).accent}33`}}>
          <div style={{fontSize:9,letterSpacing:4,color:getColor(current).accent,textTransform:"uppercase",marginBottom:4,opacity:blink?1:0.3,transition:"opacity 0.3s"}}>● Right Now</div>
          <div style={{fontSize:16,fontWeight:700,color:dark?"#f0ede6":"#1a1a1a",marginBottom:8}}>{current.message}</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
            <span style={{background:getColor(current).tag,color:getColor(current).accent,fontSize:10,padding:"3px 10px",borderRadius:20,fontFamily:"monospace"}}>⏱ {getLeft()}</span>
            {next&&<span style={{color:T.subtext,fontSize:11}}>Next: {next.label} @ {toTime(next.startH)}</span>}
          </div>
        </div>
      ):(
        <div style={{width:"100%",maxWidth:540,background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px",marginBottom:10,textAlign:"center"}}>
          <div style={{fontSize:16,color:T.text,fontWeight:600}}>{hours<13?"⏳ Starts at 1:00 PM — get ready!":"✅ All done for today! Amazing! 🎉"}</div>
          {next&&<div style={{color:T.subtext,fontSize:12,marginTop:4}}>Next: <span style={{color:getColor(next).accent}}>{next.label}</span> @ {toTime(next.startH)}</div>}
        </div>
      )}

      {/* Add Session */}
      <div style={{width:"100%",maxWidth:540,marginBottom:8}}>
        <button onClick={()=>setShowAddForm(true)} style={{width:"100%",padding:8,background:"transparent",border:`2px dashed ${T.border}`,borderRadius:12,cursor:"pointer",color:T.subtext,fontSize:12,fontWeight:600}}>➕ Add New Session</button>
      </div>

      {/* Sessions */}
      <div style={{width:"100%",maxWidth:540,display:"flex",flexDirection:"column",gap:8}}>
        {sessions.map((item,i)=>{
          const cl=getColor(item);
          const isExp=expanded===item.id;
          const isCurr=current?.id===item.id;
          const done=item.tasks.filter((_,ti)=>checkedTasks[`${item.id}-${ti}`]).length;
          const isDragOver=dragOverIdx===i;
          return(
            <div key={item.id} draggable onDragStart={()=>handleDragStart(i)} onDragOver={e=>handleDragOver(e,i)} onDrop={()=>handleDrop(i)} onDragEnd={()=>{setDragIdx(null);setDragOverIdx(null);}}
              style={{background:cl.bg,border:`${isDragOver?"2px dashed":"1px solid"} ${isCurr?cl.accent:isDragOver?cl.accent:isExp?cl.accent:"transparent"}`,borderRadius:14,overflow:"hidden",boxShadow:isCurr?`0 0 18px ${cl.accent}44`:"none",transition:"all 0.2s",opacity:dragIdx===i?0.5:1}}>
              <div style={{padding:"11px 13px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"}} onClick={()=>setExpanded(isExp?null:item.id)}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{color:cl.accent,fontSize:14,cursor:"grab"}}>⠿</span>
                  {isCurr&&<div style={{width:6,height:6,borderRadius:"50%",background:cl.accent,opacity:blink?1:0.2,flexShrink:0}}/>}
                  <div style={{background:cl.tag,color:cl.accent,fontSize:9,fontFamily:"monospace",padding:"2px 7px",borderRadius:20}}>{toTime(item.startH)}</div>
                  <span style={{color:dark?"#e8e4dc":"#1a1a1a",fontWeight:600,fontSize:12}}>{item.label}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:4}}>
                  <span style={{color:cl.accent,fontSize:9}}>{done}/{item.tasks.length}✅</span>
                  <button onClick={e=>{e.stopPropagation();openEdit(item);}} style={{background:"transparent",border:`1px solid ${cl.accent}55`,borderRadius:6,padding:"1px 5px",cursor:"pointer",color:cl.accent,fontSize:9}}>✏️</button>
                  <button onClick={e=>{e.stopPropagation();generateTasks(item.id);}} style={{background:"transparent",border:`1px solid ${cl.accent}55`,borderRadius:6,padding:"1px 5px",cursor:"pointer",color:cl.accent,fontSize:9}}>{generatingTasks===item.id?"⏳":"🤖"}</button>
                  <button onClick={e=>{e.stopPropagation();deleteSession(item.id);}} style={{background:"transparent",border:"1px solid #ef444455",borderRadius:6,padding:"1px 5px",cursor:"pointer",color:"#ef4444",fontSize:9}}>🗑️</button>
                  <span style={{color:cl.accent,fontSize:11}}>{isExp?"▲":"▼"}</span>
                </div>
              </div>
              {isExp&&(
                <div style={{padding:"0 13px 12px"}}>
                  <div style={{borderTop:`1px solid ${cl.accent}22`,paddingTop:8}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                      <div style={{color:cl.accent,fontSize:9,letterSpacing:2,textTransform:"uppercase"}}>✅ Tasks</div>
                      <button onClick={()=>generateTasks(item.id)} style={{background:cl.tag,border:"none",borderRadius:8,padding:"2px 8px",cursor:"pointer",color:cl.accent,fontSize:9}}>{generatingTasks===item.id?"⏳ Generating...":"🤖 AI Tasks"}</button>
                    </div>
                    {item.tasks.map((task,ti)=>{const checked=checkedTasks[`${item.id}-${ti}`];return(
                      <div key={ti} onClick={()=>toggleTask(item.id,ti)} style={{display:"flex",alignItems:"center",gap:7,padding:"5px 0",cursor:"pointer",borderBottom:`1px solid ${cl.accent}11`}}>
                        <div style={{width:15,height:15,borderRadius:4,border:`2px solid ${cl.accent}`,background:checked?cl.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{checked&&<span style={{color:"#000",fontSize:9,fontWeight:700}}>✓</span>}</div>
                        <span style={{color:checked?cl.accent:(dark?"#aaa":"#555"),fontSize:11,textDecoration:checked?"line-through":"none"}}>{task}</span>
                      </div>
                    );})}
                    <div style={{marginTop:6,color:T.subtext,fontSize:10,fontStyle:"italic"}}>Ends @ {toTime(item.endH)}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{marginTop:24,paddingTop:14,borderTop:`1px solid ${T.border}`,width:"100%",maxWidth:540,textAlign:"center"}}>
        <div style={{color:T.subtext,fontSize:11}}>⏰ FocusFlow — Stay consistent, stay awesome 🚀</div>
        <div style={{marginTop:4,color:T.subtext,fontSize:11}}>Made with ❤️ by <span style={{color:"#4a9eff",fontWeight:700,fontSize:13}}>Ansh</span></div>
      </div>
    </div>
  );
}