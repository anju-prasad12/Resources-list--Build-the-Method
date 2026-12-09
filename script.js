(function(){
  'use strict';

  var GROUPS = [
    { id:'write', title:'Write clear instructions',
      intro:'Go deeper on the instruction set: how to give an AI tool a clear task, context and output format.' },
    { id:'base', title:'Record the old way',
      intro:'Learn how workplaces study and time a task properly. This is the idea behind your baseline.' },
    { id:'privacy', title:'Keep personal data safe',
      intro:'Understand why personal details stay out of your input and reference pack.' },
    { id:'responsible', title:'Use AI responsibly',
      intro:'See why a person stays responsible for checking and deciding, and learn AI basics in your language.' }
  ];

  var R = [
    { g:'write',
      title:'Prompting best practices: Be clear and direct',
      by:'Anthropic (Claude Platform Docs)',
      langs:['English'], format:'Web page', level:'Beginner', time:'About 20 minutes', signup:false,
      why:'Its main test matches your buddy test: show your instructions to someone who knows nothing about the task. If they are confused, the AI will be too.',
      tip:'<b>Read:</b> the “Be clear and direct” section and its examples of unclear and clear prompts.',
      links:[{t:'Open the page', u:'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct'}] },

    { g:'write',
      title:'Prompting guide 101',
      by:'Google Workspace',
      langs:['English'], format:'PDF, 45 pages', level:'Beginner', time:'About 30 minutes to skim', signup:false,
      why:'It breaks a prompt into four parts: persona, task, context and format. It also says to review every output before you use it, because the final output is yours.',
      tip:'<b>Read:</b> the first few pages on writing effective prompts. The examples use Google tools, but the four parts work with any AI tool.',
      links:[{t:'Open the PDF', u:'https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf'}] },

    { g:'write',
      title:'Best practices for prompt engineering',
      by:'OpenAI Help Center',
      langs:['English'], format:'Web page', level:'Going deeper', time:'About 15 minutes', signup:false,
      why:'Short before-and-after examples show how to state the exact output format, replace vague words with exact ones, and say what to do instead of only what not to do.',
      tip:'<b>Look at:</b> the “less effective” and “better” examples. Skip the parts written for programmers.',
      links:[{t:'Open the page', u:'https://help.openai.com/en/articles/6654000'}] },

    { g:'base',
      title:'Work System Design (video lectures)',
      by:'NPTEL',
      langs:['English'], format:'Video lectures', level:'Going deeper', time:'About 3 hours for the lectures below', signup:false,
      why:'Engineers use method study and time study to record how a job is done today before improving it. Your baseline is a simple version of the same idea.',
      tip:'<b>Watch:</b> lectures 16 to 18 (method study and recording techniques) and 38 to 39 (steps and equipment of time study). Videos can be downloaded.',
      links:[{t:'Open the course', u:'https://archive.nptel.ac.in/courses/112107249'}] },

    { g:'privacy',
      title:'DPDP Rules, 2025: a citizen-centric framework (explainer)',
      by:'Press Information Bureau, Government of India · 17 November 2025',
      langs:['English'], format:'PDF, about 2,000 words', level:'Beginner', time:'About 10 minutes', signup:false,
      why:'A short government explainer of India’s data protection law. It lists the rights people have over their personal data, which is why your method never uses real records.',
      tip:'<b>Read:</b> the part on citizens’ rights.',
      links:[{t:'Open the PDF', u:'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf'}] },

    { g:'privacy',
      title:'DPDP Rules, 2025: explainer in Hindi',
      by:'Press Information Bureau, Government of India · 17 November 2025',
      langs:['Hindi'], format:'PDF', level:'Beginner', time:'About 10 minutes', signup:false,
      why:'The same government explainer, written in Hindi, for learners who read Hindi more easily. It lists people’s rights over their data, such as giving or refusing consent, seeing their data and asking for it to be corrected.',
      tip:'<b>Read:</b> the part on citizens’ rights.',
      links:[{t:'Open the Hindi PDF', u:'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117696401.pdf'}] },

    { g:'privacy',
      title:'The Digital Personal Data Protection Act, 2023 (full text)',
      by:'India Code · as on 19 November 2025',
      langs:['English'], format:'PDF, legal text', level:'Going deeper', time:'About 10 minutes for section 2', signup:false,
      why:'The law itself. Section 2 defines personal data as any data about a person who can be identified from it, like the phone numbers and ID numbers your stop rule keeps out.',
      tip:'<b>Read only:</b> section 2, the definitions. The rest is detailed legal text.',
      links:[{t:'Open the PDF', u:'https://www.indiacode.nic.in/bitstream/123456789/22037/2/a2023-22.pdf'}] },

    { g:'responsible',
      title:'Responsible AI for All, Part 1: Principles for Responsible AI',
      by:'NITI Aayog · February 2021',
      langs:['English'], format:'PDF report', level:'Going deeper', time:'About 30 minutes for the principles section', signup:false,
      why:'India’s seven principles for responsible AI include safety, privacy and accountability. It recommends a person in the loop for decisions that could cause harm, like your checkpoint.',
      tip:'<b>Read:</b> the list of seven principles and the section on accountability.',
      links:[{t:'Open the PDF', u:'https://niti.gov.in/sites/default/files/2023-02/Responsible-AI-22022021.pdf'}] },

    { g:'responsible',
      title:'YUVA AI for ALL',
      by:'IndiaAI Mission, Ministry of Electronics and IT',
      langs:['English','Hindi'], format:'Video course, 6 modules', level:'Beginner', time:'About 4.5 hours', signup:'some',
      why:'A free government course on AI basics, using Indian examples. It covers responsible prompting and safe AI use. The government says it is available in 11 Indian languages, including Hindi.',
      tip:'<b>Two ways in:</b> watch the modules on YouTube from the IndiaAI page with no sign-up, or enrol on FutureSkills Prime for a free certificate. You can choose another language inside the course.',
      links:[
        {t:'Watch the modules (IndiaAI page)', u:'https://indiaai.gov.in/article/yuvaai-for-all-course'},
        {t:'Enrol for a certificate', u:'https://www.futureskillsprime.in/course/yuva-ai-for-all/'}
      ] }
  ];

  /* ---------- icons ---------- */
  function svg(p){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'; }
  var IC = {
    ext:   svg('<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    web:   svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>'),
    pdf:   svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'),
    video: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
    lang:  svg('<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    lvl:   svg('<path d="M4 20V14M10 20V9M16 20V4"/>'),
    open:  svg('<path d="M20 6L9 17l-5-5"/>'),
    key:   svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
    mark:  svg('<path d="M6 3h12v18l-6-4-6 4z"/>'),
    look:  svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
  };
  var GROUP_C = { write:'royal', base:'teal', privacy:'pink', responsible:'gold' };

  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  var $ = function(id){ return document.getElementById(id); };
  var $$ = function(sel){ return [].slice.call(document.querySelectorAll(sel)); };

  function fmtIcon(f){
    f = f.toLowerCase();
    if(f.indexOf('video')>-1) return {ic:IC.video, k:'video', t:'Video'};
    if(f.indexOf('pdf')>-1) return {ic:IC.pdf, k:'pdf', t:'PDF'};
    return {ic:IC.web, k:'web', t:'Web'};
  }

  /* ---------- saved (bookmarks) ---------- */
  var SAVE_KEY = 'res-build-method-saved';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem(SAVE_KEY)||'{}') || {}; }catch(e){ saved = {}; }

  /* ---------- render resource cards ---------- */
  GROUPS.forEach(function(g){
    var intro = document.querySelector('[data-intro="'+g.id+'"]');
    if(intro) intro.textContent = g.intro;
    var host = $('grp-'+g.id);
    if(!host) return;
    var html = '';
    R.forEach(function(r, idx){
      if(r.g!==g.id) return;
      var f = fmtIcon(r.format);
      var access = r.signup===false ? '<li class="open">'+IC.open+'Free, no sign-up</li>' :
                   r.signup==='some' ? '<li class="some">'+IC.key+'Free, sign-up for certificate</li>' : '<li class="some">'+IC.key+'Free, sign-up needed</li>';
      var lvl = r.level==='Beginner' ? 'beg' : 'deep';
      html += '<article class="res" data-i="'+idx+'" data-langs="'+r.langs.join(',')+'" data-signup="'+(r.signup===false?'no':'yes')+'">'+
        '<div class="res-head">'+
          '<span class="fmt fmt-'+f.k+'" title="'+f.t+'">'+f.ic+'</span>'+
          '<div class="res-title"><h3>'+esc(r.title)+'</h3><p class="by">'+esc(r.by)+'</p></div>'+
          '<button type="button" class="bm" data-save="'+idx+'" aria-pressed="false" aria-label="Save for later: '+esc(r.title)+'">'+IC.mark+'</button>'+
        '</div>'+
        '<ul class="tags" aria-label="Details">'+
          r.langs.map(function(l){return '<li class="lang">'+IC.lang+esc(l)+'</li>';}).join('')+
          '<li>'+f.ic+esc(r.format)+'</li>'+
          '<li class="lvl '+lvl+'">'+IC.lvl+esc(r.level)+'</li>'+
          '<li>'+IC.clock+esc(r.time)+'</li>'+access+
        '</ul>'+
        '<p class="why">'+esc(r.why)+'</p>'+
        '<p class="tip"><span class="tip-ic">'+IC.look+'</span><span>'+r.tip+'</span></p>'+
        '<div class="links">'+r.links.map(function(l){
          return '<a class="go" href="'+esc(l.u)+'" target="_blank" rel="noopener noreferrer">'+esc(l.t)+IC.ext+'<span class="sr"> (opens in a new tab)</span></a>';
        }).join('')+'</div>'+
      '</article>';
    });
    html += '<p class="empty" hidden>'+IC.key+'<span>Every resource on this topic needs a sign-up. Untick “No sign-up only” on the first slide to see them.</span></p>';
    host.innerHTML = html;
  });

  /* ---------- topic jump tiles ---------- */
  $('topicNav').innerHTML = GROUPS.map(function(g,i){
    var n = R.filter(function(r){return r.g===g.id;}).length;
    var icon = document.querySelector('#g-'+g.id).parentNode.querySelector('.num').innerHTML;
    return '<li><button type="button" class="plan-link c-'+GROUP_C[g.id]+'" data-goto="'+(i+1)+'">'+
      '<span class="pi">'+icon+'</span>'+
      '<span class="pt">'+esc(g.title)+'</span>'+
      '<span class="pc" data-count="'+g.id+'">'+n+' resource'+(n===1?'':'s')+'</span>'+
    '</button></li>';
  }).join('');

  /* ---------- stats ---------- */
  $('stTotal').textContent = R.length;
  $('stOpen').textContent = R.filter(function(r){return r.signup===false;}).length;
  var langs = {}; R.forEach(function(r){ r.langs.forEach(function(l){ langs[l]=1; }); });
  $('stLangs').textContent = Object.keys(langs).length;

  /* ---------- filters ---------- */
  var lang = 'all';
  var noSignup = $('noSignup');
  try{ var savedF = JSON.parse(localStorage.getItem('res-build-method-filter')||'{}'); noSignup.checked = !!savedF.ns; }catch(e){}

  function apply(){
    var shown = 0;
    $$('.res').forEach(function(a){
      var ok = (lang==='all' || a.dataset.langs.split(',').indexOf(lang)>-1) && (!noSignup.checked || a.dataset.signup==='no');
      a.hidden = !ok; if(ok) shown++;
    });
    GROUPS.forEach(function(g){
      var host = $('grp-'+g.id);
      var n = host.querySelectorAll('.res:not([hidden])').length;
      host.querySelector('.empty').hidden = n>0;
      var pc = document.querySelector('[data-count="'+g.id+'"]');
      if(pc) pc.textContent = n+' resource'+(n===1?'':'s');
    });
    var c = $('count');
    c.textContent = shown ? 'Showing '+shown+' of '+R.length+' resources.' : 'No resources match. Untick “No sign-up only” to see them all.';
    try{ localStorage.setItem('res-build-method-filter', JSON.stringify({lang:lang, ns:noSignup.checked})); }catch(e){}
  }
  noSignup.addEventListener('change', apply);
  apply();

  /* ---------- bookmarks ---------- */
  function renderSaved(){
    var keys = Object.keys(saved).filter(function(k){ return saved[k] && R[k]; });
    $('savedNum').textContent = keys.length;
    $$('[data-save]').forEach(function(b){
      var on = !!saved[b.dataset.save];
      b.setAttribute('aria-pressed', on);
      b.closest('.res').classList.toggle('is-saved', on);
    });
    var list = $('savedList');
    if(!keys.length){
      list.innerHTML = '<li class="none">'+IC.mark+'<span>Nothing saved yet. Go back to a topic and tap the bookmark on a card you want to come back to.</span></li>';
      return;
    }
    list.innerHTML = keys.map(function(k){
      var r = R[k];
      return '<li class="c-'+GROUP_C[r.g]+'">'+fmtIcon(r.format).ic+
        '<a href="'+esc(r.links[0].u)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'<span class="sr"> (opens in a new tab)</span></a>'+
        '<span class="t">'+esc(r.time)+'</span></li>';
    }).join('');
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-save]');
    if(!b) return;
    var k = b.dataset.save;
    if(saved[k]) delete saved[k]; else saved[k] = 1;
    try{ localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); }catch(err){}
    renderSaved();
  });
  renderSaved();

  /* ---------- slide deck: cover + Back / Next paging ---------- */
  var cover = $('cover'), deck = $('deck'), deckFoot = $('deckFoot'), topbar = $('topbar');
  var pages = $$('#deck > .page');
  var backBtn = $('backBtn'), nextBtn = $('nextBtn'), deckCount = $('deckCount'), topFill = $('topFill'), dots = $('dots');
  var cur = 0;

  dots.innerHTML = pages.map(function(){ return '<i></i>'; }).join('');
  var dotEls = [].slice.call(dots.children);

  function showPage(i){
    cur = Math.max(0, Math.min(pages.length-1, i));
    pages.forEach(function(p,idx){ p.hidden = idx!==cur; });
    dotEls.forEach(function(d,idx){ d.className = idx<cur ? 'past' : (idx===cur ? 'on' : ''); });
    backBtn.disabled = false;
    var last = cur===pages.length-1;
    nextBtn.hidden = last;
    nextBtn.querySelector('.label').textContent = cur===pages.length-2 ? 'Finish' : 'Next';
    deckCount.textContent = (cur+1)+' / '+pages.length;
    topFill.style.width = ((cur+1)/pages.length*100)+'%';
    window.scrollTo(0,0);
  }

  function openDeck(i){
    cover.hidden = true; deck.hidden = false; deckFoot.hidden = false; topbar.hidden = false;
    showPage(i||0);
  }
  function closeDeck(){
    deck.hidden = true; deckFoot.hidden = true; topbar.hidden = true; cover.hidden = false; window.scrollTo(0,0);
  }

  $('startBtn').addEventListener('click', function(){ openDeck(0); });
  backBtn.addEventListener('click', function(){ if(cur===0) closeDeck(); else showPage(cur-1); });
  nextBtn.addEventListener('click', function(){ showPage(cur+1); });
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-goto]');
    if(b) openDeck(parseInt(b.dataset.goto,10));
  });
  $('restartBtn').addEventListener('click', closeDeck);
  $('savedChip').addEventListener('click', function(){ openDeck(pages.length-1); });

  document.addEventListener('keydown', function(e){
    if(deck.hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(e.key==='ArrowRight' && cur<pages.length-1) showPage(cur+1);
    if(e.key==='ArrowLeft' && cur>0) showPage(cur-1);
  });
})();
