"use strict";
(() => {
  const params=new URLSearchParams(location.search);
  const subject=["maths","science","coding"].includes(params.get("subject"))?params.get("subject"):"maths";
  const $=id=>document.getElementById(id);
  const tabNames={maths:"Primary Maths",science:"Primary Science",coding:"Primary Coding"};
  const stageNames=["Junior and senior infants","First and second class","Third and fourth class","Fifth and sixth class"];
  const stem="https://www.curriculumonline.ie/getmedia/70081350-c004-4773-8948-f70b0d4ef554/Primary-STE-and-MATHS-Spec-ENG.pdf";
  const see="https://www.curriculumonline.ie/getmedia/f3bf9b94-f019-4b28-a972-06240dae0077/Primary-SEE-Spec-ENG.pdf";
  const notes={
    "N.5":"The Number table explains arithmetic. The Shape continuum gives Venn diagrams as a way to classify objects. One number may belong to both sets. Ask the student to move the hoops before teaching the notation.",
    "CW.2":"Separating a mixture is a possible starting point. The new work is explaining the observation with a model of particles.",
    "AF.3":"Listen for three tens and three fours. If a student writes 3x + 4, ask them to point to all three groups of four.",
    "1.5":"An algorithm can be explained with words, pictures or movements. Check the sequence first, then introduce the conventions of a flowchart."
  };
  const make=(tag,body,cls)=>{
    const node=document.createElement(tag);
    if(body)node.textContent=body;
    if(cls)node.className=cls;
    return node;
  };
  function link(label,url){
    const a=make("a",label); a.href=url; a.target="_blank"; a.rel="noopener"; return a;
  }
  const all=[...primaryStrands,geography];
  const base=all.filter(([area,name])=>subject==="coding"?name==="Technology":area===subject||subject==="science"&&area==="see");
  const list=connections[subject];
  const normal=value=>value.toLowerCase().replace(/[^a-z0-9]/g,"");
  const sameOutcome=(id,value)=> {
    const input=normal(value),code=normal(id);
    return input===code || subject==="maths" && input.startsWith(code) && /^[a-z]$/.test(input.slice(code.length));
  };
  const words=value=>value.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const includes=(row,key)=>row[2].split(" ").includes(key);
  const strand=$("strand"),outcome=$("outcome"),search=$("search");
  const initial=params.get("outcome")||decodeURIComponent(location.hash.slice(1));
  let stage=0;
  if(window!==window.top)document.body.classList.add("embedded");
  document.title=tabNames[subject]+" · Our connections";
  document.querySelector('nav a[href="?subject='+subject+'"]').setAttribute("aria-current","page");
  $("intro").textContent={
    maths:"Explore five Maths strands. Choose a Junior Cycle outcome to see the primary work behind it and a question to ask in first year.",
    science:"Explore the six strands of Science, Technology and Engineering. Geography is included separately for Earth and space. Choose a Junior Cycle outcome to trace a connection.",
    coding:"Coding sits within Technology. Follow the progression from instructions with or without a device to designing and evaluating programs. No particular programming language is assumed."
  }[subject];
  $("source").href=stem+"#page="+({maths:77,science:22,coding:26})[subject];
  search.placeholder={maths:"Venn, N.5, AF.3…",science:"Forces, CW2, NOS.3…",coding:"Debug, 1.5, loops…"}[subject];
  strand.add(new Option(subject==="coding"?"Technology":"All primary strands",""));
  for(const [,name] of base)if(subject!=="coding")strand.add(new Option(name,name));
  if(subject==="coding"){
    strand.parentElement.hidden=true;
    document.body.classList.add("coding");
  }
  outcome.add(new Option("All "+list.length+" outcomes",""));
  for(const [code,label] of list)outcome.add(new Option(code+" · "+label,code));
  const initialMatch=list.find(([id])=>sameOutcome(id,initial));
  if(initialMatch)outcome.value=initialMatch[0];
  const controls=["All stages","1 · Infants","2 · 1st & 2nd","3 · 3rd & 4th","4 · 5th & 6th"];
  controls.forEach((name,index)=>{
    const button=make("button",name);button.type="button";
    button.onclick=()=>{stage=index;render();};
    $("stages").append(button);
  });
  function focusOn(code){
    search.value="";strand.value="";outcome.value=code;render();
    $("focus").scrollIntoView({block:"start"});$("focus").focus({preventScroll:true});
  }
  function shortcut(code,label){
    const a=make("a",code);
    a.href="?subject="+subject+"&outcome="+encodeURIComponent(code);
    a.title=label;a.setAttribute("aria-label",code+" · "+label);
    a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();focusOn(code);};
    return a;
  }
  function target(code){
    if(subject==="maths")return "/jcmaths/specification/#"+code;
    if(subject==="science"){
      const page={"NOS":16,"E&S":17,"CW":18,"PW":19,"BW":20}[code.split(".")[0]];
      return "https://www.curriculumonline.ie/getmedia/f668d804-6283-4d4a-84ab-c71e5b37d198/Specification-for-Junior-Cycle-Science.pdf#page="+page;
    }
    const [group,num]=code.split(".").map(Number);
    const starts=[[1,5],[1,6,8,10],[1,6]][group-1];
    const topic=starts.filter(start=>start<=num).length-1;
    return "course-reader.html?course=coding#lo-"+(group-1)+"-"+topic+"-"+(num-starts[topic]);
  }
  function showConnection([code,label,keys,kind,question]){
    const focus=$("focus");focus.tabIndex=-1;
    focus.append(make("p","Junior Cycle · "+kind,"eyebrow"),make("h2",code+" · "+label),make("p",question));
    if(notes[code])focus.append(make("div",notes[code],"note"));
    const nav=make("div","","out-links");
    nav.append(link("Read "+code+" ↗",target(code)));
    if(code==="N.5")nav.append(link("Planning · interactive Venn diagram ↗","/competencies/#/planning/venn-diagrams"));
    if(code==="CW.2")nav.append(link("Planning · modelling matter ↗","/competencies/#/planning/atom-model-star"));
    if(code==="AF.3")nav.append(link("Planning · expanding brackets ↗","/competencies/#/planning/planning-learning"));
    const clear=make("button","All outcomes");clear.type="button";
    clear.onclick=()=>{search.value="";outcome.value="";render();outcome.focus();};
    nav.append(clear);focus.append(nav);
  }
  function render(){
    const term=words(search.value);
    const hit=list.find(([code])=>code===outcome.value) || list.find(([code])=>sameOutcome(code,term));
    const matches=list.filter(row=>words(row[1]+" "+row[4]).includes(term));
    for(const id of ["map","focus","links"])$(id).replaceChildren();
    $("map").classList.toggle("single",stage!==0);
    Array.from($("stages").children).forEach((el,i)=>el.setAttribute("aria-pressed",String(i===stage)));
    if(hit)showConnection(hit);
    let count=0;
    for(const [area,name,page,units] of hit?all:base){
      if(!hit && strand.value && strand.value!==name)continue;
      const section=make("section");
      const heading=make("div","","strand-head");
      heading.append(make("h2",name),link("NCCA wording · p. "+(page-2)+" ↗",(area==="see"?see:stem)+"#page="+page));
      section.append(heading);
      for(const [key,title,...examples] of units){
        if(hit && !includes(hit,key))continue;
        if(!hit && term && !words([name,title,...examples].join(" ")).includes(term) && !matches.some(row=>includes(row,key)))continue;
        const row=make("article"),grid=make("div","","stages");
        row.append(make("h3",title),grid);
        examples.forEach((example,i)=>{
          if(stage && i!==stage-1)return;
          const cell=make("div","",example?"stage":"stage empty");
          cell.append(make("small","Stage "+(i+1)+" · "+stageNames[i]),document.createTextNode(example||"No separate outcome here."));
          grid.append(cell);
        });
        const nav=make("div","","row-links");
        const related=list.filter(entry=>includes(entry,key));
        if(related.length){
          nav.append(make("span","Junior Cycle"));
          for(const [code,label] of related){
            const a=shortcut(code,label);
            if(code===hit?.[0])a.setAttribute("aria-current","true");
            nav.append(a);
          }
        }
        if(key==="sets")nav.append(link("Sets and operations · concepts ↗","https://www.curriculumonline.ie/getattachment/18cb515c-d429-470c-afb6-8d82dacc8e7b/PMC_MC11_Number_Sets-and-operations.pdf"));
        if(key==="shape")nav.append(link("Venn diagrams · Shape continuum ↗","https://www.curriculumonline.ie/getmedia/89480cbe-f3cb-4510-bfd0-d20801e6127f/PMC_PC14_ShapeandSpace_Shape.pdf#page=1"));
        if(key==="algorithms"&&subject!=="coding")nav.append(link("Explore all coding links ↗","?subject=coding"));
        if(nav.childElementCount)row.append(nav);
        section.append(row);count++;
      }
      if(section.children.length>1)$("map").append(section);
    }
    $("status").textContent=count?(stage?stageNames[stage-1]:"Junior infants to sixth class")+" · "+count+" "+(count===1?"topic":"topics")+" · Classroom examples":"No matching topic. Try a shorter search or reset the filters.";
    if(!hit && term && matches.length){
      const links=make("div","","row-links");
      for(const [code,title] of matches){const a=shortcut(code,title);a.textContent=code+" · "+title;links.append(a);}
      $("focus").append(make("h2","Matching Junior Cycle outcomes"),links);
    }
    if(!hit&&subject==="maths"&&(!strand.value||strand.value==="Number")&&!term){
      const links=make("div","","out-links");
      const a=shortcut("N.5","Venn diagrams");a.textContent="N.5 · Venn diagrams";
      const b=shortcut("AF.3","Equivalent expressions");b.textContent="AF.3 · Expanding brackets";
      links.append(a,b,link("Planning · two hoops and one 6 ↗","/competencies/#/planning/venn-diagrams"));$("focus").append(links);
    }
    if(subject==="coding"){
      $("links").append(make("h2","A first-year check without a computer"),make("p","Give a partner instructions for drawing a square. Trace them exactly. If the last turn is missing, does the pen finish in the same position and face the same way? Ask how to repeat the instructions and change just the side length."),link("NCCA · Computational thinking progression ↗","https://www.curriculumonline.ie/getattachment/8e9187ae-d227-400e-8d94-0f69c2007177/ENG_STE-Education-Progression-Skills-Development.pdf#page=8"));
    }
    const url=new URL(location.href);
    url.hash="";
    if(hit)url.searchParams.set("outcome",hit[0]);else url.searchParams.delete("outcome");
    if(location.href!==url.href)history.replaceState(null,"",url);
  }
  strand.onchange=()=>{outcome.value="";search.value="";render();};
  outcome.onchange=()=>{strand.value="";search.value="";render();};
  search.oninput=()=>{outcome.value="";strand.value="";render();};
  $("reset").onclick=()=>{stage=0;search.value="";outcome.value="";strand.value="";render();};
  render();
})();
