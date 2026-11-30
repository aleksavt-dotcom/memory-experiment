/*************** 
 * Memory *
 ***************/


// store info about the experiment session:
let expName = 'memory';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(ds_instrRoutineBegin());
flowScheduler.add(ds_instrRoutineEachFrame());
flowScheduler.add(ds_instrRoutineEnd());
const ds_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(ds_loopLoopBegin(ds_loopLoopScheduler));
flowScheduler.add(ds_loopLoopScheduler);
flowScheduler.add(ds_loopLoopEnd);




flowScheduler.add(corsi_instrRoutineBegin());
flowScheduler.add(corsi_instrRoutineEachFrame());
flowScheduler.add(corsi_instrRoutineEnd());
const corsi_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(corsi_loopLoopBegin(corsi_loopLoopScheduler));
flowScheduler.add(corsi_loopLoopScheduler);
flowScheduler.add(corsi_loopLoopEnd);




flowScheduler.add(instrRoutineBegin());
flowScheduler.add(instrRoutineEachFrame());
flowScheduler.add(instrRoutineEnd());
const study_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(study_loopLoopBegin(study_loopLoopScheduler));
flowScheduler.add(study_loopLoopScheduler);
flowScheduler.add(study_loopLoopEnd);



flowScheduler.add(instr_distractRoutineBegin());
flowScheduler.add(instr_distractRoutineEachFrame());
flowScheduler.add(instr_distractRoutineEnd());
const math_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(math_loopLoopBegin(math_loopLoopScheduler));
flowScheduler.add(math_loopLoopScheduler);
flowScheduler.add(math_loopLoopEnd);


flowScheduler.add(instr_testRoutineBegin());
flowScheduler.add(instr_testRoutineEachFrame());
flowScheduler.add(instr_testRoutineEnd());
const test_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(test_loopLoopBegin(test_loopLoopScheduler));
flowScheduler.add(test_loopLoopScheduler);
flowScheduler.add(test_loopLoopEnd);


flowScheduler.add(goodbyeRoutineBegin());
flowScheduler.add(goodbyeRoutineEachFrame());
flowScheduler.add(goodbyeRoutineEnd());
flowScheduler.add(save_dataRoutineBegin());
flowScheduler.add(save_dataRoutineEachFrame());
flowScheduler.add(save_dataRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'conditions/digit_span.xlsx', 'path': 'conditions/digit_span.xlsx'},
    {'name': 'conditions/corsi.xlsx', 'path': 'conditions/corsi.xlsx'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'stimuli/blank.png', 'path': 'stimuli/blank.png'},
    {'name': 'stimuli/pictures/picture_18.png', 'path': 'stimuli/pictures/picture_18.png'},
    {'name': 'stimuli/pictures/picture_17.png', 'path': 'stimuli/pictures/picture_17.png'},
    {'name': 'stimuli/pictures/picture_16.png', 'path': 'stimuli/pictures/picture_16.png'},
    {'name': 'stimuli/pictures/picture_15.png', 'path': 'stimuli/pictures/picture_15.png'},
    {'name': 'stimuli/pictures/picture_14.png', 'path': 'stimuli/pictures/picture_14.png'},
    {'name': 'stimuli/pictures/picture_13.png', 'path': 'stimuli/pictures/picture_13.png'},
    {'name': 'stimuli/pictures/picture_12.png', 'path': 'stimuli/pictures/picture_12.png'},
    {'name': 'stimuli/pictures/picture_11.png', 'path': 'stimuli/pictures/picture_11.png'},
    {'name': 'stimuli/pictures/picture_10.png', 'path': 'stimuli/pictures/picture_10.png'},
    {'name': 'stimuli/pictures/picture_09.png', 'path': 'stimuli/pictures/picture_09.png'},
    {'name': 'stimuli/pictures/picture_08.png', 'path': 'stimuli/pictures/picture_08.png'},
    {'name': 'stimuli/pictures/picture_07.png', 'path': 'stimuli/pictures/picture_07.png'},
    {'name': 'stimuli/pictures/picture_06.png', 'path': 'stimuli/pictures/picture_06.png'},
    {'name': 'stimuli/pictures/picture_05.png', 'path': 'stimuli/pictures/picture_05.png'},
    {'name': 'stimuli/pictures/picture_04.png', 'path': 'stimuli/pictures/picture_04.png'},
    {'name': 'stimuli/pictures/picture_03.png', 'path': 'stimuli/pictures/picture_03.png'},
    {'name': 'stimuli/pictures/picture_02.png', 'path': 'stimuli/pictures/picture_02.png'},
    {'name': 'stimuli/pictures/picture_01.png', 'path': 'stimuli/pictures/picture_01.png'},
    {'name': 'stimuli/schemas/schema_13.png', 'path': 'stimuli/schemas/schema_13.png'},
    {'name': 'stimuli/schemas/schema_07.png', 'path': 'stimuli/schemas/schema_07.png'},
    {'name': 'stimuli/schemas/schema_17.png', 'path': 'stimuli/schemas/schema_17.png'},
    {'name': 'stimuli/schemas/schema_05.png', 'path': 'stimuli/schemas/schema_05.png'},
    {'name': 'stimuli/schemas/schema_08.png', 'path': 'stimuli/schemas/schema_08.png'},
    {'name': 'stimuli/schemas/schema_10.png', 'path': 'stimuli/schemas/schema_10.png'},
    {'name': 'stimuli/schemas/schema_12.png', 'path': 'stimuli/schemas/schema_12.png'},
    {'name': 'stimuli/schemas/schema_18.png', 'path': 'stimuli/schemas/schema_18.png'},
    {'name': 'stimuli/schemas/schema_11.png', 'path': 'stimuli/schemas/schema_11.png'},
    {'name': 'stimuli/schemas/schema_06.png', 'path': 'stimuli/schemas/schema_06.png'},
    {'name': 'stimuli/schemas/schema_14.png', 'path': 'stimuli/schemas/schema_14.png'},
    {'name': 'stimuli/schemas/schema_15.png', 'path': 'stimuli/schemas/schema_15.png'},
    {'name': 'stimuli/schemas/schema_03.png', 'path': 'stimuli/schemas/schema_03.png'},
    {'name': 'stimuli/schemas/schema_02.png', 'path': 'stimuli/schemas/schema_02.png'},
    {'name': 'stimuli/schemas/schema_04.png', 'path': 'stimuli/schemas/schema_04.png'},
    {'name': 'stimuli/schemas/schema_01.png', 'path': 'stimuli/schemas/schema_01.png'},
    {'name': 'stimuli/schemas/schema_16.png', 'path': 'stimuli/schemas/schema_16.png'},
    {'name': 'stimuli/schemas/schema_09.png', 'path': 'stimuli/schemas/schema_09.png'},
    {'name': 'conditions/test_listC.xlsx', 'path': 'conditions/test_listC.xlsx'},
    {'name': 'conditions/study_listA.xlsx', 'path': 'conditions/study_listA.xlsx'},
    {'name': 'conditions/study_listB.xlsx', 'path': 'conditions/study_listB.xlsx'},
    {'name': 'conditions/test_listB.xlsx', 'path': 'conditions/test_listB.xlsx'},
    {'name': 'conditions/study_listC.xlsx', 'path': 'conditions/study_listC.xlsx'},
    {'name': 'conditions/test_listA.xlsx', 'path': 'conditions/test_listA.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcome_text;
var key_resp_5;
var ds_instrClock;
var text_instr_ds;
var key_resp_3;
var ds_showClock;
var ds_digit;
var ds_respClock;
var ds_prompt;
var ds_typed;
var ds_key;
var feedbackClock;
var fb;
var corsi_instrClock;
var text_instr_corsi;
var key_resp_4;
var corsi_showClock;
var corsi_look;
var corsi_respClock;
var corsi_click;
var instrClock;
var instr_text;
var key_resp;
var fixClock;
var fix_cross;
var study_trialClock;
var study_text;
var study_image;
var instr_distractClock;
var distr_text;
var distr_key;
var math_trialClock;
var math_text;
var math_hint;
var math_key;
var instr_testClock;
var test_instr_text;
var test_instr_key;
var test_trialClock;
var q_text;
var opt1;
var opt2_text;
var opt3_text;
var opt4_text;
var test_key;
var goodbyeClock;
var bye_text;
var bye_key;
var save_dataClock;
var save_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  welcome_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_text',
    text: 'Здравствуйте!\n\nСпасибо, что согласились участвовать в исследовании памяти.\n\nИсследование состоит из трёх частей:\n1. Два коротких задания на память: с цифрами и с квадратами.\n2. Описания необычных роботов и аппаратов, которые нужно запомнить.\n3. Вопросы об этих аппаратах.\n\nВсё вместе займёт около 30 минут. Это не контрольная и не оценка: нас интересует, как работает память у всех людей, а не результаты конкретного человека. Ваши ответы анонимны.\n\nПеред каждой частью будет своя инструкция. Читайте её внимательно.\n\nЕсли захотите прекратить участие, скажите об этом экспериментатору.\n\nКогда будете готовы, нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.032,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_5 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "ds_instr"
  ds_instrClock = new util.Clock();
  text_instr_ds = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instr_ds',
    text: 'Сейчас по одной будут появляться цифры. Запомните их и введите в ОБРАТНОМ порядке. Например, видели 3 – 8 – 1, вводите 1 8 3. Первые две попытки тренировочные. Нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "ds_show"
  ds_showClock = new util.Clock();
  ds_digit = new visual.TextStim({
    win: psychoJS.window,
    name: 'ds_digit',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.15,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "ds_resp"
  ds_respClock = new util.Clock();
  ds_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'ds_prompt',
    text: 'Введите цифры в ОБРАТНОМ порядке. Backspace — стереть, Enter — готово',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  ds_typed = new visual.TextStim({
    win: psychoJS.window,
    name: 'ds_typed',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  ds_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "feedback"
  feedbackClock = new util.Clock();
  fb = new visual.TextStim({
    win: psychoJS.window,
    name: 'fb',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "corsi_instr"
  corsi_instrClock = new util.Clock();
  text_instr_corsi = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instr_corsi',
    text: 'Квадраты будут по очереди загораться жёлтым. Запомните порядок и потом нажмите мышкой на квадраты в том же порядке. Первые две попытки тренировочные. Нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "corsi_show"
  corsi_showClock = new util.Clock();
  corsi_look = new visual.TextStim({
    win: psychoJS.window,
    name: 'corsi_look',
    text: 'Смотрите',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.44], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "corsi_resp"
  corsi_respClock = new util.Clock();
  corsi_click = new visual.TextStim({
    win: psychoJS.window,
    name: 'corsi_click',
    text: 'Нажмите на квадраты в том же порядке',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.44], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "instr"
  instrClock = new util.Clock();
  // Run 'Begin Experiment' code from setup_code
  // ---- общие переменные (доступны во всех рутинах онлайн) ----
  window.cb_list = ['A', 'B', 'C'][Math.floor(Math.random() * 3)];  // запасной вариант
  window.study_file = '';
  window.test_file = '';
  window.fmt = function (x) {
      const s = String(x);
      return s.endsWith('.0') ? s.slice(0, -2) : s;
  };
  window.options = [];
  window.chosen = '';
  window.ds_results = [];
  window.corsi_results = [];
  window.seq = [];
  window.ds_now = '';
  window.typed = '';
  window.typed_show = '_';
  window.fb_text = '';
  window.clicks = [];
  window.was_down = true;
  window.lit_i = -1;
  window.lit_until = 0;
  window.math_clock = null;
  window.math_a = 0;
  window.math_b = 0;
  window.is_true = true;
  window.problem = '';
  
  // ---- квадраты Корси и мышь ----
  window.BASE_COL = new util.Color('#2F4F9F');
  window.LIGHT_COL = new util.Color('#FFD400');
  const corsi_pos = [[-0.35, 0.28], [0.05, 0.31], [0.40, 0.22], [-0.18, 0.09], [0.21, 0.04],
                     [-0.44, -0.10], [0.42, -0.13], [-0.10, -0.26], [0.24, -0.30]];
  window.corsi_blocks = corsi_pos.map((p, i) => new visual.Rect({
      win: psychoJS.window, name: 'corsi_' + i, units: 'height',
      width: 0.09, height: 0.09, pos: p,
      fillColor: BASE_COL, lineColor: new util.Color('black'), lineWidth: 1
  }));
  window.corsi_mouse = new core.Mouse({win: psychoJS.window});
  
  // ---- DataPipe: номер списка (A/B/C) по очереди ----
  fetch('https://pipe.jspsych.org/api/condition/', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: '*/*'},
      body: JSON.stringify({experimentID: 'DHaqE7lWZiWA'})
  }).then(r => r.json()).then(d => {
      if (d.condition !== undefined) {
          cb_list = ['A', 'B', 'C'][d.condition];
      }
  }).catch(e => console.error('condition error', e));
  instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_text',
    text: 'Задания на память закончились. Теперь начинается основная часть.\n\nВы увидите описания 18 необычных роботов и аппаратов. Каждое описание будет на экране 30 секунд, потом сразу появится следующее. Рядом с некоторыми описаниями будет схема или картинка.\n\nПостарайтесь запомнить как можно больше:\n• сколько у аппарата деталей,\n• какого они цвета,\n• где что расположено,\n• что аппарат делает в разных ситуациях.\n\nПосле этого будет небольшая пауза, а затем вопросы обо всех аппаратах.\n\nКогда будете готовы, нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "fix"
  fixClock = new util.Clock();
  fix_cross = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_cross',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "study_trial"
  study_trialClock = new util.Clock();
  study_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'study_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.4), 0], draggable: false, height: 0.032,  wrapWidth: 0.7, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  study_image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'study_image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.43, 0], 
    draggable: false,
    size : [0.72, 0.54],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  // Initialize components for Routine "instr_distract"
  instr_distractClock = new util.Clock();
  distr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'distr_text',
    text: 'Небольшая пауза с примерами.\n\nНа экране появится пример с ответом. Если ответ ВЕРНЫЙ, нажмите стрелку ВПРАВО →. Если НЕВЕРНЫЙ, нажмите стрелку ВЛЕВО ←.\n\nОтвечайте быстро и точно. Это займёт 2 минуты.\n\nНажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  distr_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "math_trial"
  math_trialClock = new util.Clock();
  math_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'math_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  math_hint = new visual.TextStim({
    win: psychoJS.window,
    name: 'math_hint',
    text: '← неверно верно →',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.2)], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  math_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instr_test"
  instr_testClock = new util.Clock();
  test_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'test_instr_text',
    text: 'Теперь вопросы об аппаратах, которые вы видели.\n\nУ каждого вопроса 4 варианта ответа. Нажмите клавишу с номером ответа: 1, 2, 3 или 4. Если не помните, выберите вариант, который кажется наиболее вероятным.\n\nНажмите ПРОБЕЛ, чтобы начать.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  test_instr_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test_trial"
  test_trialClock = new util.Clock();
  q_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'q_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], draggable: false, height: 0.04,  wrapWidth: 1.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -1.0 
  });
  
  opt1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'opt1',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.12], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -2.0 
  });
  
  opt2_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'opt2_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -3.0 
  });
  
  opt3_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'opt3_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -4.0 
  });
  
  opt4_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'opt4_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.18)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: -5.0 
  });
  
  test_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "goodbye"
  goodbyeClock = new util.Clock();
  bye_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'bye_text',
    text: 'Эксперимент завершён. Спасибо за участие!\nНажмите ПРОБЕЛ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  bye_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "save_data"
  save_dataClock = new util.Clock();
  save_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'save_text',
    text: 'Сохраняем результаты… Пожалуйста, не закрывайте страницу.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var _key_resp_5_allKeys;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_5.keys = undefined;
    key_resp_5.rt = undefined;
    _key_resp_5_allKeys = [];
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(welcome_text);
    welcomeComponents.push(key_resp_5);
    
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_text* updates
    if (t >= 0.0 && welcome_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_text.tStart = t;  // (not accounting for frame time here)
      welcome_text.frameNStart = frameN;  // exact frame index
      
      welcome_text.setAutoDraw(true);
    }
    
    
    // if welcome_text is active this frame...
    if (welcome_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_5* updates
    if (t >= 1 && key_resp_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_5.tStart = t;  // (not accounting for frame time here)
      key_resp_5.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_5.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_5.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_5.clearEvents(); });
    }
    
    // if key_resp_5 is active this frame...
    if (key_resp_5.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_5.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_5_allKeys = _key_resp_5_allKeys.concat(theseKeys);
      if (_key_resp_5_allKeys.length > 0) {
        key_resp_5.keys = _key_resp_5_allKeys[_key_resp_5_allKeys.length - 1].name;  // just the last key pressed
        key_resp_5.rt = _key_resp_5_allKeys[_key_resp_5_allKeys.length - 1].rt;
        key_resp_5.duration = _key_resp_5_allKeys[_key_resp_5_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    welcomeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_5.corr, level);
    }
    psychoJS.experiment.addData('key_resp_5.keys', key_resp_5.keys);
    if (typeof key_resp_5.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_5.rt', key_resp_5.rt);
        psychoJS.experiment.addData('key_resp_5.duration', key_resp_5.duration);
        routineTimer.reset();
        }
    
    key_resp_5.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ds_instrMaxDurationReached;
var _key_resp_3_allKeys;
var ds_instrMaxDuration;
var ds_instrComponents;
function ds_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ds_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ds_instrClock.reset();
    routineTimer.reset();
    ds_instrMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    psychoJS.experiment.addData('ds_instr.started', globalClock.getTime());
    ds_instrMaxDuration = null
    // keep track of which components have finished
    ds_instrComponents = [];
    ds_instrComponents.push(text_instr_ds);
    ds_instrComponents.push(key_resp_3);
    
    ds_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ds_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ds_instr' ---
    // get current time
    t = ds_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_instr_ds* updates
    if (t >= 0.0 && text_instr_ds.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instr_ds.tStart = t;  // (not accounting for frame time here)
      text_instr_ds.frameNStart = frameN;  // exact frame index
      
      text_instr_ds.setAutoDraw(true);
    }
    
    
    // if text_instr_ds is active this frame...
    if (text_instr_ds.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_3* updates
    if (t >= 0.0 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    // if key_resp_3 is active this frame...
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    ds_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ds_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ds_instr' ---
    ds_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ds_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "ds_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ds_loop;
function ds_loopLoopBegin(ds_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    ds_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'conditions/digit_span.xlsx',
      seed: undefined, name: 'ds_loop'
    });
    psychoJS.experiment.addLoop(ds_loop); // add the loop to the experiment
    currentLoop = ds_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    ds_loop.forEach(function() {
      snapshot = ds_loop.getSnapshot();
    
      ds_loopLoopScheduler.add(importConditions(snapshot));
      ds_loopLoopScheduler.add(ds_showRoutineBegin(snapshot));
      ds_loopLoopScheduler.add(ds_showRoutineEachFrame());
      ds_loopLoopScheduler.add(ds_showRoutineEnd(snapshot));
      ds_loopLoopScheduler.add(ds_respRoutineBegin(snapshot));
      ds_loopLoopScheduler.add(ds_respRoutineEachFrame());
      ds_loopLoopScheduler.add(ds_respRoutineEnd(snapshot));
      ds_loopLoopScheduler.add(feedbackRoutineBegin(snapshot));
      ds_loopLoopScheduler.add(feedbackRoutineEachFrame());
      ds_loopLoopScheduler.add(feedbackRoutineEnd(snapshot));
      ds_loopLoopScheduler.add(ds_loopLoopEndIteration(ds_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function ds_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(ds_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function ds_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var corsi_loop;
function corsi_loopLoopBegin(corsi_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    corsi_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'conditions/corsi.xlsx',
      seed: undefined, name: 'corsi_loop'
    });
    psychoJS.experiment.addLoop(corsi_loop); // add the loop to the experiment
    currentLoop = corsi_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    corsi_loop.forEach(function() {
      snapshot = corsi_loop.getSnapshot();
    
      corsi_loopLoopScheduler.add(importConditions(snapshot));
      corsi_loopLoopScheduler.add(corsi_showRoutineBegin(snapshot));
      corsi_loopLoopScheduler.add(corsi_showRoutineEachFrame());
      corsi_loopLoopScheduler.add(corsi_showRoutineEnd(snapshot));
      corsi_loopLoopScheduler.add(corsi_respRoutineBegin(snapshot));
      corsi_loopLoopScheduler.add(corsi_respRoutineEachFrame());
      corsi_loopLoopScheduler.add(corsi_respRoutineEnd(snapshot));
      corsi_loopLoopScheduler.add(feedbackRoutineBegin(snapshot));
      corsi_loopLoopScheduler.add(feedbackRoutineEachFrame());
      corsi_loopLoopScheduler.add(feedbackRoutineEnd(snapshot));
      corsi_loopLoopScheduler.add(corsi_loopLoopEndIteration(corsi_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function corsi_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(corsi_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function corsi_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var study_loop;
function study_loopLoopBegin(study_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    study_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: study_file,
      seed: undefined, name: 'study_loop'
    });
    psychoJS.experiment.addLoop(study_loop); // add the loop to the experiment
    currentLoop = study_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    study_loop.forEach(function() {
      snapshot = study_loop.getSnapshot();
    
      study_loopLoopScheduler.add(importConditions(snapshot));
      study_loopLoopScheduler.add(fixRoutineBegin(snapshot));
      study_loopLoopScheduler.add(fixRoutineEachFrame());
      study_loopLoopScheduler.add(fixRoutineEnd(snapshot));
      study_loopLoopScheduler.add(study_trialRoutineBegin(snapshot));
      study_loopLoopScheduler.add(study_trialRoutineEachFrame());
      study_loopLoopScheduler.add(study_trialRoutineEnd(snapshot));
      study_loopLoopScheduler.add(study_loopLoopEndIteration(study_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function study_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(study_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function study_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var math_loop;
function math_loopLoopBegin(math_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    math_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 200, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'math_loop'
    });
    psychoJS.experiment.addLoop(math_loop); // add the loop to the experiment
    currentLoop = math_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    math_loop.forEach(function() {
      snapshot = math_loop.getSnapshot();
    
      math_loopLoopScheduler.add(importConditions(snapshot));
      math_loopLoopScheduler.add(math_trialRoutineBegin(snapshot));
      math_loopLoopScheduler.add(math_trialRoutineEachFrame());
      math_loopLoopScheduler.add(math_trialRoutineEnd(snapshot));
      math_loopLoopScheduler.add(math_loopLoopEndIteration(math_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function math_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(math_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function math_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var test_loop;
function test_loopLoopBegin(test_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    test_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: test_file,
      seed: undefined, name: 'test_loop'
    });
    psychoJS.experiment.addLoop(test_loop); // add the loop to the experiment
    currentLoop = test_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    test_loop.forEach(function() {
      snapshot = test_loop.getSnapshot();
    
      test_loopLoopScheduler.add(importConditions(snapshot));
      test_loopLoopScheduler.add(test_trialRoutineBegin(snapshot));
      test_loopLoopScheduler.add(test_trialRoutineEachFrame());
      test_loopLoopScheduler.add(test_trialRoutineEnd(snapshot));
      test_loopLoopScheduler.add(test_loopLoopEndIteration(test_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function test_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(test_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function test_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var ds_showMaxDurationReached;
var seq;
var ds_now;
var ds_showMaxDuration;
var ds_showComponents;
function ds_showRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ds_show' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ds_showClock.reset();
    routineTimer.reset();
    ds_showMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ds_show_code
    seq = String(sequence).split('-');
    ds_now = '+';
    psychoJS.experiment.addData('ds_show.started', globalClock.getTime());
    ds_showMaxDuration = null
    // keep track of which components have finished
    ds_showComponents = [];
    ds_showComponents.push(ds_digit);
    
    ds_showComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ds_showRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ds_show' ---
    // get current time
    t = ds_showClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from ds_show_code
    if (t < 0.8) {
        ds_now = '+';
    } else {
        const k = Math.floor((t - 0.8) / 1.0);
        if (k < seq.length) {
            ds_now = ((t - 0.8) % 1.0 < 0.8) ? seq[k] : '';
        } else {
            continueRoutine = false;
        }
    }
    
    // *ds_digit* updates
    if (t >= 0.0 && ds_digit.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      ds_digit.setText(ds_now, false);
      // keep track of start time/frame for later
      ds_digit.tStart = t;  // (not accounting for frame time here)
      ds_digit.frameNStart = frameN;  // exact frame index
      
      ds_digit.setAutoDraw(true);
    }
    
    
    // if ds_digit is active this frame...
    if (ds_digit.status === PsychoJS.Status.STARTED) {
      // update params
      ds_digit.setText(ds_now, false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    ds_showComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ds_showRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ds_show' ---
    ds_showComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ds_show.stopped', globalClock.getTime());
    // the Routine "ds_show" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ds_respMaxDurationReached;
var _ds_key_allKeys;
var typed;
var typed_show;
var ds_respMaxDuration;
var ds_respComponents;
function ds_respRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'ds_resp' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ds_respClock.reset();
    routineTimer.reset();
    ds_respMaxDurationReached = false;
    // update component parameters for each repeat
    ds_key.keys = undefined;
    ds_key.rt = undefined;
    _ds_key_allKeys = [];
    // Run 'Begin Routine' code from ds_resp_code
    typed = '';
    typed_show = '_';
    psychoJS.experiment.addData('ds_resp.started', globalClock.getTime());
    ds_respMaxDuration = null
    // keep track of which components have finished
    ds_respComponents = [];
    ds_respComponents.push(ds_prompt);
    ds_respComponents.push(ds_typed);
    ds_respComponents.push(ds_key);
    
    ds_respComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function ds_respRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'ds_resp' ---
    // get current time
    t = ds_respClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *ds_prompt* updates
    if (t >= 0.0 && ds_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ds_prompt.tStart = t;  // (not accounting for frame time here)
      ds_prompt.frameNStart = frameN;  // exact frame index
      
      ds_prompt.setAutoDraw(true);
    }
    
    
    // if ds_prompt is active this frame...
    if (ds_prompt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *ds_typed* updates
    if (t >= 0.0 && ds_typed.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      ds_typed.setText(typed_show, false);
      // keep track of start time/frame for later
      ds_typed.tStart = t;  // (not accounting for frame time here)
      ds_typed.frameNStart = frameN;  // exact frame index
      
      ds_typed.setAutoDraw(true);
    }
    
    
    // if ds_typed is active this frame...
    if (ds_typed.status === PsychoJS.Status.STARTED) {
      // update params
      ds_typed.setText(typed_show, false);
    }
    
    
    // *ds_key* updates
    if (t >= 0.0 && ds_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ds_key.tStart = t;  // (not accounting for frame time here)
      ds_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { ds_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { ds_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { ds_key.clearEvents(); });
    }
    
    // if ds_key is active this frame...
    if (ds_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = ds_key.getKeys({
        keyList: typeof ['0','1','2','3','4','5','6','7','8','9','num_0','num_1','num_2','num_3','num_4','num_5','num_6','num_7','num_8','num_9','backspace','return','num_enter'] === 'string' ? [['0','1','2','3','4','5','6','7','8','9','num_0','num_1','num_2','num_3','num_4','num_5','num_6','num_7','num_8','num_9','backspace','return','num_enter']] : ['0','1','2','3','4','5','6','7','8','9','num_0','num_1','num_2','num_3','num_4','num_5','num_6','num_7','num_8','num_9','backspace','return','num_enter'], 
        waitRelease: false
      });
      _ds_key_allKeys = _ds_key_allKeys.concat(theseKeys);
      if (_ds_key_allKeys.length > 0) {
        ds_key.keys = _ds_key_allKeys.map((key) => key.name);  // storing all keys
        ds_key.rt = _ds_key_allKeys.map((key) => key.rt);
        ds_key.duration = _ds_key_allKeys.map((key) => key.duration);
      }
    }
    
    // Run 'Each Frame' code from ds_resp_code
    typed = '';
    let done = false;
    for (let k of (ds_key.keys || [])) {
        k = k.replace('num_', '');
        if (/^[0-9]$/.test(k)) {
            typed += k;
        } else if (k === 'backspace') {
            typed = typed.slice(0, -1);
        } else if ((k === 'return' || k === 'enter') && typed.length > 0) {
            done = true;
            break;
        }
    }
    typed_show = typed.length > 0 ? typed : '_';
    if (done) {
        continueRoutine = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    ds_respComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var fb_text;
function ds_respRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'ds_resp' ---
    ds_respComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('ds_resp.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(ds_key.corr, level);
    }
    psychoJS.experiment.addData('ds_key.keys', ds_key.keys);
    if (typeof ds_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('ds_key.rt', ds_key.rt);
        psychoJS.experiment.addData('ds_key.duration', ds_key.duration);
        }
    
    ds_key.stop();
    // Run 'End Routine' code from ds_resp_code
    const correct_resp = seq.slice().reverse().join('');
    const ds_ok = (typed === correct_resp) ? 1 : 0;
    psychoJS.experiment.addData('ds_sequence', sequence);
    psychoJS.experiment.addData('ds_response', typed);
    psychoJS.experiment.addData('ds_correct', ds_ok);
    if (!Number(practice)) {
        ds_results.push([Number(seq_len), ds_ok]);
        const same = ds_results.filter(r => r[0] === Number(seq_len)).map(r => r[1]);
        if (same.length === 2 && same[0] + same[1] === 0) {
            ds_loop.finished = true;
        }
    }
    fb_text = ds_ok ? 'Верно!' : 'Неверно. Нужно было: ' + seq.slice().reverse().join(' ');
    // the Routine "ds_resp" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var feedbackMaxDurationReached;
var feedbackMaxDuration;
var feedbackComponents;
function feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'feedback' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    feedbackClock.reset(routineTimer.getTime());
    routineTimer.add(2.000000);
    feedbackMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from feedback_code
    if (!Number(practice)) {
        continueRoutine = false;
    }
    fb.setText(fb_text);
    psychoJS.experiment.addData('feedback.started', globalClock.getTime());
    feedbackMaxDuration = null
    // keep track of which components have finished
    feedbackComponents = [];
    feedbackComponents.push(fb);
    
    feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'feedback' ---
    // get current time
    t = feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fb* updates
    if (t >= 0.0 && fb.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fb.tStart = t;  // (not accounting for frame time here)
      fb.frameNStart = frameN;  // exact frame index
      
      fb.setAutoDraw(true);
    }
    
    
    // if fb is active this frame...
    if (fb.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fb.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fb.tStop = t;  // not accounting for scr refresh
      fb.frameNStop = frameN;  // exact frame index
      // update status
      fb.status = PsychoJS.Status.FINISHED;
      fb.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'feedback' ---
    feedbackComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('feedback.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (feedbackMaxDurationReached) {
        feedbackClock.add(feedbackMaxDuration);
    } else {
        feedbackClock.add(2.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var corsi_instrMaxDurationReached;
var _key_resp_4_allKeys;
var corsi_instrMaxDuration;
var corsi_instrComponents;
function corsi_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'corsi_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    corsi_instrClock.reset();
    routineTimer.reset();
    corsi_instrMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_4.keys = undefined;
    key_resp_4.rt = undefined;
    _key_resp_4_allKeys = [];
    psychoJS.experiment.addData('corsi_instr.started', globalClock.getTime());
    corsi_instrMaxDuration = null
    // keep track of which components have finished
    corsi_instrComponents = [];
    corsi_instrComponents.push(text_instr_corsi);
    corsi_instrComponents.push(key_resp_4);
    
    corsi_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function corsi_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'corsi_instr' ---
    // get current time
    t = corsi_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_instr_corsi* updates
    if (t >= 0.0 && text_instr_corsi.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instr_corsi.tStart = t;  // (not accounting for frame time here)
      text_instr_corsi.frameNStart = frameN;  // exact frame index
      
      text_instr_corsi.setAutoDraw(true);
    }
    
    
    // if text_instr_corsi is active this frame...
    if (text_instr_corsi.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_4* updates
    if (t >= 0.0 && key_resp_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_4.tStart = t;  // (not accounting for frame time here)
      key_resp_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.clearEvents(); });
    }
    
    // if key_resp_4 is active this frame...
    if (key_resp_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_4.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_4_allKeys = _key_resp_4_allKeys.concat(theseKeys);
      if (_key_resp_4_allKeys.length > 0) {
        key_resp_4.keys = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_4.rt = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].rt;
        key_resp_4.duration = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    corsi_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function corsi_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'corsi_instr' ---
    corsi_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('corsi_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_4.keys', key_resp_4.keys);
    if (typeof key_resp_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_4.rt', key_resp_4.rt);
        psychoJS.experiment.addData('key_resp_4.duration', key_resp_4.duration);
        routineTimer.reset();
        }
    
    key_resp_4.stop();
    // the Routine "corsi_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var corsi_showMaxDurationReached;
var corsi_showMaxDuration;
var corsi_showComponents;
function corsi_showRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'corsi_show' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    corsi_showClock.reset();
    routineTimer.reset();
    corsi_showMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from corsi_show_code
    seq = String(sequence).split('-').map(Number);
    for (const blk of corsi_blocks) {
        blk.setFillColor(BASE_COL);
        blk.setAutoDraw(true);
    }
    psychoJS.experiment.addData('corsi_show.started', globalClock.getTime());
    corsi_showMaxDuration = null
    // keep track of which components have finished
    corsi_showComponents = [];
    corsi_showComponents.push(corsi_look);
    
    corsi_showComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var lit;
function corsi_showRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'corsi_show' ---
    // get current time
    t = corsi_showClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from corsi_show_code
    let lit = -1;
    if (t >= 1.0) {
        const k = Math.floor((t - 1.0) / 1.0);
        if (k < seq.length && (t - 1.0) % 1.0 < 0.8) {
            lit = seq[k];
        }
    }
    corsi_blocks.forEach((blk, i) => blk.setFillColor(i === lit ? LIGHT_COL : BASE_COL));
    if (t > 1.0 + seq.length) {
        continueRoutine = false;
    }
    
    // *corsi_look* updates
    if (t >= 0.0 && corsi_look.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      corsi_look.tStart = t;  // (not accounting for frame time here)
      corsi_look.frameNStart = frameN;  // exact frame index
      
      corsi_look.setAutoDraw(true);
    }
    
    
    // if corsi_look is active this frame...
    if (corsi_look.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    corsi_showComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function corsi_showRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'corsi_show' ---
    corsi_showComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('corsi_show.stopped', globalClock.getTime());
    // the Routine "corsi_show" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var corsi_respMaxDurationReached;
var clicks;
var was_down;
var lit_i;
var lit_until;
var corsi_respMaxDuration;
var corsi_respComponents;
function corsi_respRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'corsi_resp' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    corsi_respClock.reset();
    routineTimer.reset();
    corsi_respMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from corsi_resp_code
    clicks = [];
    was_down = true;
    lit_i = -1;
    lit_until = 0;
    psychoJS.experiment.addData('corsi_resp.started', globalClock.getTime());
    corsi_respMaxDuration = null
    // keep track of which components have finished
    corsi_respComponents = [];
    corsi_respComponents.push(corsi_click);
    
    corsi_respComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function corsi_respRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'corsi_resp' ---
    // get current time
    t = corsi_respClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from corsi_resp_code
    const down = corsi_mouse.getPressed()[0];
    if (down && !was_down) {
        for (let i = 0; i < corsi_blocks.length; i++) {
            if (corsi_blocks[i].contains(corsi_mouse)) {
                clicks.push(i);
                lit_i = i;
                lit_until = t + 0.25;
                break;
            }
        }
    }
    was_down = down;
    corsi_blocks.forEach((blk, i) => blk.setFillColor((i === lit_i && t < lit_until) ? LIGHT_COL : BASE_COL));
    if (clicks.length >= seq.length && t >= lit_until + 0.2) {
        continueRoutine = false;
    }
    
    // *corsi_click* updates
    if (t >= 0.0 && corsi_click.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      corsi_click.tStart = t;  // (not accounting for frame time here)
      corsi_click.frameNStart = frameN;  // exact frame index
      
      corsi_click.setAutoDraw(true);
    }
    
    
    // if corsi_click is active this frame...
    if (corsi_click.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    corsi_respComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function corsi_respRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'corsi_resp' ---
    corsi_respComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('corsi_resp.stopped', globalClock.getTime());
    // Run 'End Routine' code from corsi_resp_code
    for (const blk of corsi_blocks) {
        blk.setAutoDraw(false);
    }
    const corsi_ok = (clicks.length === seq.length && clicks.every((c, i) => c === seq[i])) ? 1 : 0;
    psychoJS.experiment.addData('corsi_sequence', sequence);
    psychoJS.experiment.addData('corsi_response', clicks.join('-'));
    psychoJS.experiment.addData('corsi_correct', corsi_ok);
    if (!Number(practice)) {
        corsi_results.push([Number(seq_len), corsi_ok]);
        const same = corsi_results.filter(r => r[0] === Number(seq_len)).map(r => r[1]);
        if (same.length === 2 && same[0] + same[1] === 0) {
            corsi_loop.finished = true;
        }
    }
    fb_text = corsi_ok ? 'Верно!' : 'Неверно.';
    // the Routine "corsi_resp" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instrMaxDurationReached;
var study_file;
var test_file;
var _key_resp_allKeys;
var instrMaxDuration;
var instrComponents;
function instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instrClock.reset();
    routineTimer.reset();
    instrMaxDurationReached = false;
    // update component parameters for each repeat
    study_file = 'conditions/study_list' + cb_list + '.xlsx';
    test_file = 'conditions/test_list' + cb_list + '.xlsx';
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('instr.started', globalClock.getTime());
    instrMaxDuration = null
    // keep track of which components have finished
    instrComponents = [];
    instrComponents.push(instr_text);
    instrComponents.push(key_resp);
    
    instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr' ---
    // get current time
    t = instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr_text* updates
    if (t >= 0.0 && instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_text.tStart = t;  // (not accounting for frame time here)
      instr_text.frameNStart = frameN;  // exact frame index
      
      instr_text.setAutoDraw(true);
    }
    
    
    // if instr_text is active this frame...
    if (instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr' ---
    instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fixMaxDurationReached;
var fixMaxDuration;
var fixComponents;
function fixRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fixClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    fixMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('fix.started', globalClock.getTime());
    fixMaxDuration = null
    // keep track of which components have finished
    fixComponents = [];
    fixComponents.push(fix_cross);
    
    fixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function fixRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix' ---
    // get current time
    t = fixClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_cross* updates
    if (t >= 0.0 && fix_cross.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_cross.tStart = t;  // (not accounting for frame time here)
      fix_cross.frameNStart = frameN;  // exact frame index
      
      fix_cross.setAutoDraw(true);
    }
    
    
    // if fix_cross is active this frame...
    if (fix_cross.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_cross.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_cross.tStop = t;  // not accounting for scr refresh
      fix_cross.frameNStop = frameN;  // exact frame index
      // update status
      fix_cross.status = PsychoJS.Status.FINISHED;
      fix_cross.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fixRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix' ---
    fixComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fixMaxDurationReached) {
        fixClock.add(fixMaxDuration);
    } else {
        fixClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var study_trialMaxDurationReached;
var study_trialMaxDuration;
var study_trialComponents;
function study_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'study_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    study_trialClock.reset(routineTimer.getTime());
    routineTimer.add(30.000000);
    study_trialMaxDurationReached = false;
    // update component parameters for each repeat
    study_text.setText(text);
    study_image.setImage(image);
    psychoJS.experiment.addData('study_trial.started', globalClock.getTime());
    study_trialMaxDuration = null
    // keep track of which components have finished
    study_trialComponents = [];
    study_trialComponents.push(study_text);
    study_trialComponents.push(study_image);
    
    study_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function study_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'study_trial' ---
    // get current time
    t = study_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *study_text* updates
    if (t >= 0.0 && study_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      study_text.tStart = t;  // (not accounting for frame time here)
      study_text.frameNStart = frameN;  // exact frame index
      
      study_text.setAutoDraw(true);
    }
    
    
    // if study_text is active this frame...
    if (study_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 30 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (study_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      study_text.tStop = t;  // not accounting for scr refresh
      study_text.frameNStop = frameN;  // exact frame index
      // update status
      study_text.status = PsychoJS.Status.FINISHED;
      study_text.setAutoDraw(false);
    }
    
    
    // *study_image* updates
    if (t >= 0.0 && study_image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      study_image.tStart = t;  // (not accounting for frame time here)
      study_image.frameNStart = frameN;  // exact frame index
      
      study_image.setAutoDraw(true);
    }
    
    
    // if study_image is active this frame...
    if (study_image.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 30 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (study_image.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      study_image.tStop = t;  // not accounting for scr refresh
      study_image.frameNStop = frameN;  // exact frame index
      // update status
      study_image.status = PsychoJS.Status.FINISHED;
      study_image.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    study_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function study_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'study_trial' ---
    study_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('study_trial.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (study_trialMaxDurationReached) {
        study_trialClock.add(study_trialMaxDuration);
    } else {
        study_trialClock.add(30.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr_distractMaxDurationReached;
var _distr_key_allKeys;
var instr_distractMaxDuration;
var instr_distractComponents;
function instr_distractRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr_distract' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr_distractClock.reset();
    routineTimer.reset();
    instr_distractMaxDurationReached = false;
    // update component parameters for each repeat
    distr_key.keys = undefined;
    distr_key.rt = undefined;
    _distr_key_allKeys = [];
    psychoJS.experiment.addData('instr_distract.started', globalClock.getTime());
    instr_distractMaxDuration = null
    // keep track of which components have finished
    instr_distractComponents = [];
    instr_distractComponents.push(distr_text);
    instr_distractComponents.push(distr_key);
    
    instr_distractComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instr_distractRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr_distract' ---
    // get current time
    t = instr_distractClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *distr_text* updates
    if (t >= 0.0 && distr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      distr_text.tStart = t;  // (not accounting for frame time here)
      distr_text.frameNStart = frameN;  // exact frame index
      
      distr_text.setAutoDraw(true);
    }
    
    
    // if distr_text is active this frame...
    if (distr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *distr_key* updates
    if (t >= 1 && distr_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      distr_key.tStart = t;  // (not accounting for frame time here)
      distr_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { distr_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { distr_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { distr_key.clearEvents(); });
    }
    
    // if distr_key is active this frame...
    if (distr_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = distr_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _distr_key_allKeys = _distr_key_allKeys.concat(theseKeys);
      if (_distr_key_allKeys.length > 0) {
        distr_key.keys = _distr_key_allKeys[_distr_key_allKeys.length - 1].name;  // just the last key pressed
        distr_key.rt = _distr_key_allKeys[_distr_key_allKeys.length - 1].rt;
        distr_key.duration = _distr_key_allKeys[_distr_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instr_distractComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var math_clock;
function instr_distractRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr_distract' ---
    instr_distractComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instr_distract.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(distr_key.corr, level);
    }
    psychoJS.experiment.addData('distr_key.keys', distr_key.keys);
    if (typeof distr_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('distr_key.rt', distr_key.rt);
        psychoJS.experiment.addData('distr_key.duration', distr_key.duration);
        routineTimer.reset();
        }
    
    distr_key.stop();
    // Run 'End Routine' code from distr_code
    math_clock = new util.Clock()
    // the Routine "instr_distract" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var math_trialMaxDurationReached;
var math_a;
var math_b;
var is_true;
var problem;
var _math_key_allKeys;
var math_trialMaxDuration;
var math_trialComponents;
function math_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'math_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    math_trialClock.reset();
    routineTimer.reset();
    math_trialMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from math_code
    if (math_clock.getTime() > 120) {
        math_loop.finished = true;
        continueRoutine = false;
    }
    math_a = 11 + Math.floor(Math.random() * 39);
    math_b = 2 + Math.floor(Math.random() * 8);
    is_true = Math.random() < 0.5;
    const deltas = [-3, -2, -1, 1, 2, 3];
    const shown = is_true ? math_a + math_b : math_a + math_b + deltas[Math.floor(Math.random() * deltas.length)];
    problem = math_a + ' + ' + math_b + ' = ' + shown;
    math_text.setText(problem);
    math_key.keys = undefined;
    math_key.rt = undefined;
    _math_key_allKeys = [];
    psychoJS.experiment.addData('math_trial.started', globalClock.getTime());
    math_trialMaxDuration = null
    // keep track of which components have finished
    math_trialComponents = [];
    math_trialComponents.push(math_text);
    math_trialComponents.push(math_hint);
    math_trialComponents.push(math_key);
    
    math_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function math_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'math_trial' ---
    // get current time
    t = math_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *math_text* updates
    if (t >= 0.0 && math_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      math_text.tStart = t;  // (not accounting for frame time here)
      math_text.frameNStart = frameN;  // exact frame index
      
      math_text.setAutoDraw(true);
    }
    
    
    // if math_text is active this frame...
    if (math_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *math_hint* updates
    if (t >= 0.0 && math_hint.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      math_hint.tStart = t;  // (not accounting for frame time here)
      math_hint.frameNStart = frameN;  // exact frame index
      
      math_hint.setAutoDraw(true);
    }
    
    
    // if math_hint is active this frame...
    if (math_hint.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *math_key* updates
    if (t >= 0.0 && math_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      math_key.tStart = t;  // (not accounting for frame time here)
      math_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { math_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { math_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { math_key.clearEvents(); });
    }
    
    // if math_key is active this frame...
    if (math_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = math_key.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _math_key_allKeys = _math_key_allKeys.concat(theseKeys);
      if (_math_key_allKeys.length > 0) {
        math_key.keys = _math_key_allKeys[_math_key_allKeys.length - 1].name;  // just the last key pressed
        math_key.rt = _math_key_allKeys[_math_key_allKeys.length - 1].rt;
        math_key.duration = _math_key_allKeys[_math_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    math_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function math_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'math_trial' ---
    math_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('math_trial.stopped', globalClock.getTime());
    // Run 'End Routine' code from math_code
    if (math_key.keys) {
        psychoJS.experiment.addData('math_problem', problem);
        psychoJS.experiment.addData('math_correct', ((math_key.keys === 'right') === is_true) ? 1 : 0);
        psychoJS.experiment.addData('math_rt', math_key.rt);
    }
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(math_key.corr, level);
    }
    psychoJS.experiment.addData('math_key.keys', math_key.keys);
    if (typeof math_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('math_key.rt', math_key.rt);
        psychoJS.experiment.addData('math_key.duration', math_key.duration);
        routineTimer.reset();
        }
    
    math_key.stop();
    // the Routine "math_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr_testMaxDurationReached;
var _test_instr_key_allKeys;
var instr_testMaxDuration;
var instr_testComponents;
function instr_testRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr_test' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr_testClock.reset();
    routineTimer.reset();
    instr_testMaxDurationReached = false;
    // update component parameters for each repeat
    test_instr_key.keys = undefined;
    test_instr_key.rt = undefined;
    _test_instr_key_allKeys = [];
    psychoJS.experiment.addData('instr_test.started', globalClock.getTime());
    instr_testMaxDuration = null
    // keep track of which components have finished
    instr_testComponents = [];
    instr_testComponents.push(test_instr_text);
    instr_testComponents.push(test_instr_key);
    
    instr_testComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function instr_testRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr_test' ---
    // get current time
    t = instr_testClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *test_instr_text* updates
    if (t >= 0.0 && test_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_instr_text.tStart = t;  // (not accounting for frame time here)
      test_instr_text.frameNStart = frameN;  // exact frame index
      
      test_instr_text.setAutoDraw(true);
    }
    
    
    // if test_instr_text is active this frame...
    if (test_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *test_instr_key* updates
    if (t >= 1 && test_instr_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_instr_key.tStart = t;  // (not accounting for frame time here)
      test_instr_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { test_instr_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { test_instr_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { test_instr_key.clearEvents(); });
    }
    
    // if test_instr_key is active this frame...
    if (test_instr_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = test_instr_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _test_instr_key_allKeys = _test_instr_key_allKeys.concat(theseKeys);
      if (_test_instr_key_allKeys.length > 0) {
        test_instr_key.keys = _test_instr_key_allKeys[_test_instr_key_allKeys.length - 1].name;  // just the last key pressed
        test_instr_key.rt = _test_instr_key_allKeys[_test_instr_key_allKeys.length - 1].rt;
        test_instr_key.duration = _test_instr_key_allKeys[_test_instr_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instr_testComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instr_testRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr_test' ---
    instr_testComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instr_test.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(test_instr_key.corr, level);
    }
    psychoJS.experiment.addData('test_instr_key.keys', test_instr_key.keys);
    if (typeof test_instr_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('test_instr_key.rt', test_instr_key.rt);
        psychoJS.experiment.addData('test_instr_key.duration', test_instr_key.duration);
        routineTimer.reset();
        }
    
    test_instr_key.stop();
    // the Routine "instr_test" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var test_trialMaxDurationReached;
var options;
var _test_key_allKeys;
var test_trialMaxDuration;
var test_trialComponents;
function test_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    test_trialClock.reset();
    routineTimer.reset();
    test_trialMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from test_code
    options = [fmt(correct), fmt(opt2), fmt(opt3), fmt(opt4)];
    util.shuffle(options);
    q_text.setText(question);
    opt1.setText('1)  ' + options[0]);
    opt2_text.setText('2)  ' + options[1]);
    opt3_text.setText('3)  ' + options[2]);
    opt4_text.setText('4)  ' + options[3]);
    test_key.keys = undefined;
    test_key.rt = undefined;
    _test_key_allKeys = [];
    psychoJS.experiment.addData('test_trial.started', globalClock.getTime());
    test_trialMaxDuration = null
    // keep track of which components have finished
    test_trialComponents = [];
    test_trialComponents.push(q_text);
    test_trialComponents.push(opt1);
    test_trialComponents.push(opt2_text);
    test_trialComponents.push(opt3_text);
    test_trialComponents.push(opt4_text);
    test_trialComponents.push(test_key);
    
    test_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_trial' ---
    // get current time
    t = test_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *q_text* updates
    if (t >= 0.0 && q_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      q_text.tStart = t;  // (not accounting for frame time here)
      q_text.frameNStart = frameN;  // exact frame index
      
      q_text.setAutoDraw(true);
    }
    
    
    // if q_text is active this frame...
    if (q_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *opt1* updates
    if (t >= 0.0 && opt1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      opt1.tStart = t;  // (not accounting for frame time here)
      opt1.frameNStart = frameN;  // exact frame index
      
      opt1.setAutoDraw(true);
    }
    
    
    // if opt1 is active this frame...
    if (opt1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *opt2_text* updates
    if (t >= 0.0 && opt2_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      opt2_text.tStart = t;  // (not accounting for frame time here)
      opt2_text.frameNStart = frameN;  // exact frame index
      
      opt2_text.setAutoDraw(true);
    }
    
    
    // if opt2_text is active this frame...
    if (opt2_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *opt3_text* updates
    if (t >= 0.0 && opt3_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      opt3_text.tStart = t;  // (not accounting for frame time here)
      opt3_text.frameNStart = frameN;  // exact frame index
      
      opt3_text.setAutoDraw(true);
    }
    
    
    // if opt3_text is active this frame...
    if (opt3_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *opt4_text* updates
    if (t >= 0.0 && opt4_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      opt4_text.tStart = t;  // (not accounting for frame time here)
      opt4_text.frameNStart = frameN;  // exact frame index
      
      opt4_text.setAutoDraw(true);
    }
    
    
    // if opt4_text is active this frame...
    if (opt4_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *test_key* updates
    if (t >= 0.0 && test_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_key.tStart = t;  // (not accounting for frame time here)
      test_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { test_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { test_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { test_key.clearEvents(); });
    }
    
    // if test_key is active this frame...
    if (test_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = test_key.getKeys({
        keyList: typeof ['1','2','3','4','num_1','num_2','num_3','num_4'] === 'string' ? [['1','2','3','4','num_1','num_2','num_3','num_4']] : ['1','2','3','4','num_1','num_2','num_3','num_4'], 
        waitRelease: false
      });
      _test_key_allKeys = _test_key_allKeys.concat(theseKeys);
      if (_test_key_allKeys.length > 0) {
        test_key.keys = _test_key_allKeys[_test_key_allKeys.length - 1].name;  // just the last key pressed
        test_key.rt = _test_key_allKeys[_test_key_allKeys.length - 1].rt;
        test_key.duration = _test_key_allKeys[_test_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var chosen;
function test_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_trial' ---
    test_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_trial.stopped', globalClock.getTime());
    // Run 'End Routine' code from test_code
    if (test_key.keys && test_key.keys.length > 0) {
        const k = Number(String(test_key.keys).replace('num_', ''));
        chosen = options[k - 1];
    } else {
        chosen = '';
    }
    psychoJS.experiment.addData('chosen', chosen);
    psychoJS.experiment.addData('is_correct', (chosen === fmt(correct)) ? 1 : 0);
    psychoJS.experiment.addData('resp_rt', test_key.rt);
    psychoJS.experiment.addData('cb_list', cb_list);
    psychoJS.experiment.addData('ds_total', ds_results.reduce((s, r) => s + r[1], 0));
    psychoJS.experiment.addData('corsi_total', corsi_results.reduce((s, r) => s + r[1], 0));
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(test_key.corr, level);
    }
    psychoJS.experiment.addData('test_key.keys', test_key.keys);
    if (typeof test_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('test_key.rt', test_key.rt);
        psychoJS.experiment.addData('test_key.duration', test_key.duration);
        routineTimer.reset();
        }
    
    test_key.stop();
    // the Routine "test_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var goodbyeMaxDurationReached;
var _bye_key_allKeys;
var goodbyeMaxDuration;
var goodbyeComponents;
function goodbyeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'goodbye' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    goodbyeClock.reset();
    routineTimer.reset();
    goodbyeMaxDurationReached = false;
    // update component parameters for each repeat
    bye_key.keys = undefined;
    bye_key.rt = undefined;
    _bye_key_allKeys = [];
    psychoJS.experiment.addData('goodbye.started', globalClock.getTime());
    goodbyeMaxDuration = null
    // keep track of which components have finished
    goodbyeComponents = [];
    goodbyeComponents.push(bye_text);
    goodbyeComponents.push(bye_key);
    
    goodbyeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function goodbyeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'goodbye' ---
    // get current time
    t = goodbyeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *bye_text* updates
    if (t >= 0.0 && bye_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bye_text.tStart = t;  // (not accounting for frame time here)
      bye_text.frameNStart = frameN;  // exact frame index
      
      bye_text.setAutoDraw(true);
    }
    
    
    // if bye_text is active this frame...
    if (bye_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *bye_key* updates
    if (t >= 1 && bye_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bye_key.tStart = t;  // (not accounting for frame time here)
      bye_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { bye_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { bye_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { bye_key.clearEvents(); });
    }
    
    // if bye_key is active this frame...
    if (bye_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = bye_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _bye_key_allKeys = _bye_key_allKeys.concat(theseKeys);
      if (_bye_key_allKeys.length > 0) {
        bye_key.keys = _bye_key_allKeys[_bye_key_allKeys.length - 1].name;  // just the last key pressed
        bye_key.rt = _bye_key_allKeys[_bye_key_allKeys.length - 1].rt;
        bye_key.duration = _bye_key_allKeys[_bye_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    goodbyeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function goodbyeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'goodbye' ---
    goodbyeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('goodbye.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(bye_key.corr, level);
    }
    psychoJS.experiment.addData('bye_key.keys', bye_key.keys);
    if (typeof bye_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('bye_key.rt', bye_key.rt);
        psychoJS.experiment.addData('bye_key.duration', bye_key.duration);
        routineTimer.reset();
        }
    
    bye_key.stop();
    // the Routine "goodbye" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var save_dataMaxDurationReached;
var save_dataMaxDuration;
var save_dataComponents;
function save_dataRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'save_data' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    save_dataClock.reset();
    routineTimer.reset();
    save_dataMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from save_code
    // не скачивать файл участнику — данные уйдут в DataPipe
    psychoJS._saveResults = 0;
    
    // собираем CSV из всех строк (все столбцы, текст с запятыми в кавычках)
    const rows = psychoJS.experiment._trialsData;
    const keys = [...new Set(rows.flatMap(r => Object.keys(r)))];
    const esc = v => {
        if (v === undefined || v === null) return '';
        const s = String(v);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const csv = [keys.map(esc).join(',')]
        .concat(rows.map(r => keys.map(k => esc(r[k])).join(',')))
        .join('\n');
    
    const filename = 'memory_' + expInfo['participant'] + '_' + psychoJS.experiment._datetime + '.csv';
    
    fetch('https://pipe.jspsych.org/api/data/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: '*/*'},
        body: JSON.stringify({
            experimentID: 'DHaqE7lWZiWA',
            filename: filename,
            data: csv
        })
    }).then(r => r.json()).then(d => {
        console.log(d);
        quitPsychoJS('Спасибо! Данные сохранены.', true);
    }).catch(e => {
        console.error(e);
        quitPsychoJS('Не удалось сохранить данные. Сообщите экспериментатору.', false);
    });
    psychoJS.experiment.addData('save_data.started', globalClock.getTime());
    save_dataMaxDuration = null
    // keep track of which components have finished
    save_dataComponents = [];
    save_dataComponents.push(save_text);
    
    save_dataComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function save_dataRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'save_data' ---
    // get current time
    t = save_dataClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *save_text* updates
    if (t >= 0.0 && save_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      save_text.tStart = t;  // (not accounting for frame time here)
      save_text.frameNStart = frameN;  // exact frame index
      
      save_text.setAutoDraw(true);
    }
    
    
    // if save_text is active this frame...
    if (save_text.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    save_dataComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function save_dataRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'save_data' ---
    save_dataComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('save_data.stopped', globalClock.getTime());
    // the Routine "save_data" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
