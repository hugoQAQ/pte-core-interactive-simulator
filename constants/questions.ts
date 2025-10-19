
import { Question, QuestionSection, QuestionType } from '../types';

export { QuestionSection };

export const PTE_CORE_QUESTIONS: Question[] = [
  // Speaking & Writing
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.PERSONAL_INTRODUCTION,
    title_en: "Personal Introduction",
    title_zh: "个人介绍",
    description_en: "You will have 25 seconds to read a prompt and prepare your response. Then, you will have 30 seconds to record your introduction. This item is not scored.",
    description_zh: "您将有25秒时间阅读提示并准备您的回答。然后，您将有30秒时间录制您的介绍。此项不计分。",
    prepTime: 25,
    answerTime: 30,
    tips_en: "Relax and be yourself. Speak clearly and confidently. Briefly mention your name, where you are from, and your reason for taking the test.",
    tips_zh: "放轻松，做自己。口齿清晰，充满自信地发言。简要提及您的姓名、来自哪里以及参加考试的原因。",
    content: {
      text: "Please introduce yourself. Talk about your hobbies, interests, or why you are learning English."
    },
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.READ_ALOUD,
    title_en: "Read Aloud",
    title_zh: "朗读句子",
    description_en: "Look at the text below. In 35 seconds, you must read this text aloud as naturally and clearly as possible.",
    description_zh: "请看下面的文本。在35秒内，您必须尽可能自然、清晰地朗读这段文字。",
    prepTime: 35,
    answerTime: 35,
    tips_en: "⭐ ~35 Marks (Speaking & Reading). PRIMARY FOCUS: FLUENCY (not pronunciation). Strategy: (1) Speak at natural, steady pace - don't use extreme intonation. (2) Don't stress words excessively. (3) CRITICAL: If difficult word appears, it's better to skip it or mispronounce fluently than to fumble/pause/self-correct. Fluency beats accuracy.",
    tips_zh: "⭐ 约35分（口语和阅读）。主要重点：流畅度（不是发音）。策略：(1)用自然、稳定的节奏说话 - 不要使用极端语调。(2)不要过度重读单词。(3)关键：如果遇到难词，最好跳过或流畅地读错，也不要卡壳/停顿/自我纠正。流畅度胜过准确度。",
    content: {
      text: "Globalization has transformed the world economy, creating a more interconnected and interdependent system. While it offers numerous opportunities for growth and development, it also presents significant challenges, such as increased competition and the potential for economic instability."
    },
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.REPEAT_SENTENCE,
    title_en: "Repeat Sentence",
    title_zh: "重复句子",
    description_en: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will only hear the sentence once.",
    description_zh: "您将听到一个句子。请一字不差地重复您听到的句子。您只会听到一次该句子。",
    prepTime: 3,
    answerTime: 15,
    tips_en: "⭐ 30 Marks (Speaking & Listening). PRIMARY FOCUS: FLUENCY (content only 3 marks!). Strategy: (1) Aim to reproduce 50-60% of content flawlessly & fluently. (2) CRITICAL: Wait for recording bar to activate AFTER audio ends before speaking. (3) If you speak smoothly even with missing words, you earn full fluency points. Smoothness > Accuracy.",
    tips_zh: "⭐ 30分（口语和听力）。主要重点：流畅度（内容仅3分！）。策略：(1)力求以无误且流畅的方式再现50-60%的内容。(2)关键：等待录音条在音频结束后激活，然后再开始说话。(3)即使缺少单词，如果你说话流畅，你也能获得满分流畅度。流畅性>准确性。",
    content: {}, // Audio prompt
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.DESCRIBE_IMAGE,
    title_en: "Describe Image",
    title_zh: "描述图片",
    description_en: "Look at the image below. In 25 seconds, please speak about what the image is showing.",
    description_zh: "请看下面的图片。在25秒内，请描述图片所展示的内容。",
    prepTime: 25,
    answerTime: 40,
    tips_en: "⭐ 8-10 Marks (Speaking). PRIMARY FOCUS: FLUENCY (content largely ignored by AI). Strategy: (1) Use 25-sec prep to write 4 keywords (colors, numbers, labels). (2) Speak only 20-25 seconds (not full 40s). (3) Use MEMORIZED TEMPLATE for high fluency. Template: 'The image represents [keyword1]. There's important information about [keyword2] and [keyword3]. However, [keyword4] seems different. From analysis, maximum value is constant. In conclusion, the image shows complicated data and analysis.' Insert your 4 keywords.",
    tips_zh: "⭐ 8-10分（口语）。主要重点：流畅度（AI基本忽略内容）。策略：(1)利用25秒准备写下4个关键词（颜色、数字、标签）。(2)只说20-25秒（不是全部40秒）。(3)使用记住的模板以保持高流畅度。模板：'这张图片表示[关键词1]。关于[关键词2]和[关键词3]有重要信息。但是，[关键词4]似乎不同。从分析来看，最大值是恒定的。总之，这张图片显示复杂的数据和分析。'插入您的4个关键词。",
    content: {
      imageUrl: "https://picsum.photos/seed/businesschart/600/400"
    },
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.RESPOND_TO_A_SITUATION,
    title_en: "Respond to a Situation",
    title_zh: "回应情景",
    description_en: "You will hear a description of a situation. After the audio finishes, you have 20 seconds to prepare. Then, speak for 40 seconds.",
    description_zh: "您将听到一个情景描述。音频结束后，您有20秒钟准备。然后，请说40秒。",
    prepTime: 20,
    answerTime: 40,
    tips_en: "⭐ 8-10 Marks (Speaking & Listening). FOCUS: Appropriacy, Fluency, Cohesion. Strategy: Use template for smooth delivery. TEMPLATE (Formal Request/Apology): 'Hi [Lecturer/Mr. David], I know it's already very late. I would like to request you to understand the complexity and do the needful. It's overwhelming that [INSERT SPECIFIC LINE: 'I'm sick and doctors advised two weeks off']. Your help will do wonders. I wholeheartedly request you to consider this, and my sincere apology if I made mistakes.' Link parts logically with one unique line.",
    tips_zh: "⭐ 8-10分（口语和听力）。重点：适当性、流畅度、连贯性。策略：使用模板确保流畅表达。模板（正式请求/道歉）：'Hi [讲师/David先生]，我知道已经很晚了。我想请您理解这件事的复杂性并采取必要措施。令人困扰的是[插入具体内容：'我生病了，医生建议休假两周']。您的帮助对我意义重大。我诚恳地请求您考虑这一点，如果我犯了错误，我真诚地道歉。'用一条独特的行来逻辑连接各部分。",
    content: {}, // Audio prompt
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.ANSWER_SHORT_QUESTION,
    title_en: "Answer Short Question",
    title_zh: "回答简短问题",
    description_en: "You will hear a question. Please give a simple and short answer. Often, one or a few words is enough.",
    description_zh: "您将听到一个问题。请给出一个简单而简短的回答。通常，一个或几个词就足够了。",
    prepTime: 3,
    answerTime: 10,
    tips_en: "⚠️ LOW PRIORITY (1-2 marks). Non-priority module. Strategy: (1) If you know answer, state clearly. (2) If you don't know, say 'I don't know' or repeat question. (3) This will NOT negatively affect overall score. Don't waste time studying for this.",
    tips_zh: "⚠️ 低优先级（1-2分）。非优先级模块。策略：(1)如果知道答案，清楚地说出来。(2)如果不知道，说'我不知道'或重复问题。(3)这不会对整体成绩产生负面影响。不要花时间为此学习。",
    content: {}, // Audio prompt
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.SUMMARIZE_WRITTEN_TEXT,
    title_en: "Summarize Written Text",
    title_zh: "总结书面文本",
    description_en: "Read the passage below and summarize it in 25-50 words. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
    description_zh: "阅读下面的文章，并用25-50字进行总结。您有10分钟时间完成此任务。评分将基于您的写作质量以及您的回答是否很好地呈现了文章的要点。",
    prepTime: 0,
    answerTime: 600,
    tips_en: "⭐ HIGH PRIORITY (4-5 marks, Reading & Writing). FOCUS: FORM, GRAMMAR, SPELLING. Strategy: (1) Read text quickly. (2) Identify and COPY/PASTE 2 complete sentences (from full stop to full stop). (3) Combine using comma + simple connector (e.g., ', and'). (4) DO NOT use adverbs like 'furthermore' or 'hence'. Simple = Better. Example: 'Sentence1, and Sentence2.' This ensures grammatical perfection.",
    tips_zh: "⭐ 高优先级（4-5分，阅读和写作）。重点：形式、语法、拼写。策略：(1)快速阅读文本。(2)找到并复制/粘贴2个完整的句子（从句号到句号）。(3)用逗号+简单连接词组合（例如'，and'）。(4)不要使用'furthermore'或'hence'等副词。简单=更好。例子：'句子1，and句子2。'这确保语法完美。",
    content: {
      text: "Artificial intelligence (AI) is rapidly evolving from a niche technology to a ubiquitous tool reshaping industries and daily life. Its applications span from autonomous vehicles and medical diagnostics to personalized entertainment and financial modeling. However, this progress is accompanied by significant ethical and societal questions. Concerns about job displacement due to automation, algorithmic bias perpetuating social inequalities, and the potential for autonomous systems to make life-or-death decisions without human oversight are paramount. Striking a balance between fostering innovation and establishing robust regulatory frameworks is the primary challenge for policymakers and society at large to ensure that AI develops in a manner that is both beneficial and equitable.",
      wordLimit: 50
    },
  },
  {
    section: QuestionSection.SPEAKING_WRITING,
    type: QuestionType.WRITE_EMAIL,
    title_en: "Write Email",
    title_zh: "写邮件",
    description_en: "You will have 9 minutes to read the prompt and write an email. Your response should be no more than 120 words and no less than 50 words.",
    description_zh: "您将有9分钟时间阅读提示并写一封电子邮件。您的回复应不超过120字且不少于50字。",
    prepTime: 0,
    answerTime: 540,
    tips_en: "⭐ PRIORITY (max 20 marks, Writing). FOCUS: EMAIL CONVENTIONS, GRAMMAR, STRUCTURE. Target 80-100 words. Strategy: (1) CONVENTIONS: Start 'Dear [Name]' (Hi for informal), end 'Regards [Your Name]'. (2) STRUCTURE: Use linking words - Introduction (reason), Firstly (point 1), Furthermore (point 2), Conclusion. (3) ALL sentences must be complete & grammatically correct. Example: 'Dear Manager, I am writing to thank you for the opportunity. Firstly, I learned new skills. Furthermore, I will apply them at work. Regards, [Name]'",
    tips_zh: "⭐ 优先级（最多20分，写作）。重点：电子邮件约定、语法、结构。目标80-100字。策略：(1)约定：以'Dear [姓名]'开头（非正式用Hi），以'Regards [您的姓名]'结尾。(2)结构：使用连接词 - 介绍（原因）、首先（要点1）、此外（要点2）、结论。(3)所有句子都必须完整且语法正确。例子：'Dear Manager, I am writing to thank you. Firstly, I learned skills. Furthermore, I will apply them. Regards, [Name]'",
    content: {
      text: "You recently attended a workshop organized by your company. Write an email to your manager. In your email, you should:\n\n- Thank your manager for the opportunity.\n- Briefly describe what you learned from the workshop.\n- Suggest how the new skills can be applied to your work.",
      wordLimit: 120
    },
  },
  // Reading
  {
    section: QuestionSection.READING,
    type: QuestionType.READING_WRITING_FILL_IN_THE_BLANKS,
    title_en: "Reading & Writing: Fill in the Blanks",
    title_zh: "阅读与写作：填空",
    description_en: "Below is a text with blanks. Click on each blank and select the appropriate word from the drop-down list.",
    description_zh: "下方是一段有空格的文本。点击每个空格，从下拉列表中选择合适的词语。",
    prepTime: 0,
    answerTime: 120,
    tips_en: "⭐ HIGH PRIORITY (20-25 marks, Reading & Writing). Strategy: This is crucial integrated module. Each correct blank = 2 marks (1 Reading, 1 Writing). Success requires knowledge of GRAMMAR, COLLOCATIONS, and CONTEXT. Focus maximum effort here - this is highest-value task in Reading section. Spend adequate time to understand each blank's grammatical function and word relationships.",
    tips_zh: "⭐ 高优先级（20-25分，阅读和写作）。策略：这是关键的综合模块。每个正确的空白=2分（1阅读，1写作）。成功需要掌握语法、搭配和上下文。在这里集中最大努力 - 这是阅读部分价值最高的任务。花足够的时间理解每个空白的语法功能和词语关系。",
    content: {
      passage: "The study of climate change requires a comprehensive [[understanding, belief, opinion, guess]] of various Earth systems. Scientists must analyze vast amounts of data to [[predict, prevent, ignore, create]] future trends. This data often comes from satellites, which provide a global [[perspective, limitation, problem, detail]] on atmospheric conditions. The ultimate goal is to develop effective strategies to [[mitigate, encourage, intensify, accept]] the adverse effects of a warming planet."
    }
  },
  {
    section: QuestionSection.READING,
    type: QuestionType.MULTIPLE_CHOICE_MULTIPLE_ANSWERS_R,
    title_en: "Multiple Choice, Multiple Answers",
    title_zh: "多项选择（多选）",
    description_en: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
    description_zh: "阅读文本并选择所有正确的选项来回答问题。不止一个答案是正确的。",
    prepTime: 0,
    answerTime: 120,
    tips_en: "⚠️ LOW PRIORITY - SKIP IMMEDIATELY. Module has NEGATIVE MARKING. Strategy: (1) Select one answer randomly. (2) Click next immediately. (3) Do NOT study for this module. Conserve time and mental energy for high-weightage FIB tasks. This is a score trap - avoid.",
    tips_zh: "⚠️ 低优先级 - 立即跳过。此模块有负面标记。策略：(1)随机选择一个答案。(2)立即点击下一步。(3)不要为此模块学习。节省时间和精力用于高权重的填空任务。这是得分陷阱 - 避免。",
    content: {
      passage: "Urban green spaces, such as parks, community gardens, and rooftop farms, play a crucial role in enhancing the quality of city life. They provide essential ecosystem services, including air and water purification, temperature regulation, and noise reduction. Furthermore, these areas offer significant social and psychological benefits. They serve as venues for community interaction, physical activity, and stress relief, contributing to the overall well-being of urban residents. Economic advantages are also notable, as properties near well-maintained parks often have higher market values.",
      question: "According to the passage, what are the benefits of urban green spaces?",
      options: [
        "They help to clean the air and water.",
        "They can increase the value of nearby homes.",
        "They are the primary source of food for city residents.",
        "They provide places for people to exercise and socialize.",
        "They reduce the need for public transportation."
      ],
      correctAnswers: [0, 1, 3]
    }
  },
  {
    section: QuestionSection.READING,
    type: QuestionType.REORDER_PARAGRAPHS,
    title_en: "Re-order Paragraphs",
    title_zh: "段落排序",
    description_en: "The text boxes on the left are in a random order. Restore the original order by dragging them to the right panel.",
    description_zh: "左侧的文本框是乱序的。请将它们拖到右侧面板中，恢复原文顺序。",
    prepTime: 0,
    answerTime: 120,
    tips_en: "⭐ MEDIUM PRIORITY (5-6 marks, Reading). Time Management: Max 1.5 minutes per question. Strategy: (1) Score is based on 'correct adjacent pairs' only - not complete order. (2) Quickly identify topic/independent sentence and logical flow. (3) If solution isn't clear within 90 seconds, select random order and MOVE ON. Focus effort on high-value FIB tasks instead.",
    tips_zh: "⭐ 中等优先级（5-6分，阅读）。时间管理：每个问题最多1.5分钟。策略：(1)分数仅基于'正确相邻对' - 不是完整顺序。(2)快速识别主题/独立句子和逻辑流程。(3)如果解决方案在90秒内不清楚，选择随机顺序并继续。将精力集中在高价值的填空任务上。",
    content: {
      paragraphs: [
        "This process allows them to convert light energy into chemical energy, stored in the form of glucose.",
        "The primary producers in most ecosystems are plants, which perform photosynthesis.",
        "Ultimately, this energy is transferred through the food chain as animals consume plants and other animals.",
        "It is this foundation that supports the entire web of life."
      ]
    }
  },
  {
    section: QuestionSection.READING,
    type: QuestionType.READING_FILL_IN_THE_BLANKS,
    title_en: "Reading: Fill in the Blanks",
    title_zh: "阅读：填空",
    description_en: "Below is a text with blanks. Drag the words from the box below to the appropriate blanks.",
    description_zh: "下方是一段有空格的文本。请将下方框中的词语拖到相应的空格处。",
    prepTime: 0,
    answerTime: 120,
    tips_en: "⭐ HIGH PRIORITY (25-30 marks, Reading only). Strategy: This is high-weightage module. Each correct word = 1 mark for Reading (potentially 25-30 marks total). Focus advanced reading skills on: (1) GRAMMAR understanding, (2) COLLOCATIONS (words that go together), (3) CONTEXT. Skim text quickly to identify topic. For each blank, identify required part of speech (noun, verb, adjective, etc.). This task is critical for Reading score.",
    tips_zh: "⭐ 高优先级（25-30分，仅阅读）。策略：这是高权重模块。每个正确的词=1阅读分（总计可能25-30分）。在阅读上集中高级技能：(1)语法理解，(2)搭配（经常一起使用的词），(3)上下文。快速浏览文本以识别主题。对于每个空白，识别所需的词性（名词、动词、形容词等）。此任务对阅读成绩至关重要。",
    content: {
      passage: "Effective time management is a ___ skill for both personal and professional success. It involves setting clear goals, prioritizing tasks, and allocating time ___. By mastering this, individuals can reduce stress and improve ___. Many tools and techniques are available to ___ in this process, from simple to-do lists to sophisticated software.",
      wordBank: ["crucial", "productivity", "assist", "accordingly"]
    }
  },
  {
    section: QuestionSection.READING,
    type: QuestionType.MULTIPLE_CHOICE_SINGLE_ANSWER_R,
    title_en: "Multiple Choice, Single Answer",
    title_zh: "多项选择（单选）",
    description_en: "Read the text and answer the question by selecting the correct response. Only one response is correct.",
    description_zh: "阅读文本并选择正确的选项来回答问题。只有一个答案是正确的。",
    prepTime: 0,
    answerTime: 90,
    tips_en: "⚠️ LOW PRIORITY - SKIP or RUSH. Strategy: (1) This module will NOT significantly affect Reading score. (2) Select one answer randomly. (3) Click next immediately without spending time. Preserve mental energy and time for high-value FIB modules (Reading FIB and R&W FIB). Don't get caught on these low-impact questions.",
    tips_zh: "⚠️ 低优先级 - 跳过或快速完成。策略：(1)此模块不会显著影响阅读成绩。(2)随机选择一个答案。(3)立即点击下一步，不要花时间。为高价值的填空模块（阅读填空和读写填空）节省精力和时间。不要被这些低影响问题困扰。",
    content: {
      passage: "The concept of 'neuroplasticity' refers to the brain's remarkable ability to reorganize itself by forming new neural connections throughout life. This adaptability allows the neurons (nerve cells) in the brain to compensate for injury and disease and to adjust their activities in response to new situations or to changes in their environment. For a long time, it was believed that the adult brain was a static, fixed entity. However, modern research has shown that the brain is, in fact, a dynamic structure that continues to change and adapt well into adulthood.",
      question: "What is the main point of the passage?",
      options: [
        "The adult brain is a static and unchangeable organ.",
        "Neuroplasticity is a concept only applicable to brain injuries.",
        "The brain can change and adapt throughout a person's life.",
        "Modern research on the brain is often inaccurate."
      ],
      correctAnswers: [2]
    }
  },
  // Listening
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.SUMMARIZE_SPOKEN_TEXT,
    title_en: "Summarize Spoken Text",
    title_zh: "总结口语文本",
    description_en: "You will hear a short lecture. Write a summary for a fellow student who was not present at the lecture. You should write 20-30 words. You have 8 minutes to finish this task.",
    description_zh: "您将听到一段简短的讲座。请为一位未出席讲座的同学写一份摘要。您应写20-30字。您有8分钟完成此任务。",
    prepTime: 0,
    answerTime: 480,
    tips_en: "⭐ 6-8 Marks (Listening & Writing). FOCUS: FORM, GRAMMAR, SPELLING. Strategy: (1) While listening, write small connected phrases (4-5 words each), NOT single keywords. (2) Construct grammatically perfect 20-30 word summary. (3) Use TEMPLATE: 'The talk was about [topic]. Firstly, the speaker talked about [phrase1]. Later, the speaker said [phrase2].' This ensures perfect grammar with minimal words. Perfect form > content.",
    tips_zh: "⭐ 6-8分（听力和写作）。重点：形式、语法、拼写。策略：(1)边听边写小的连接短语（每个4-5个词），不是单个关键词。(2)构建语法完美的20-30字摘要。(3)使用模板：'讲座是关于[主题]。首先，讲者谈论了[短语1]。后来，讲者说了[短语2]。'这确保了完美的语法，字数最少。完美的形式>内容。",
    content: { wordLimit: 30 },
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.MULTIPLE_CHOICE_MULTIPLE_ANSWERS_L,
    title_en: "Multiple Choice, Multiple Answers",
    title_zh: "多项选择（多选）",
    description_en: "Listen to the recording and answer the question by selecting all the correct responses. More than one response is correct.",
    description_zh: "听录音并选择所有正确的选项来回答问题。不止一个答案是正确的。",
    prepTime: 0,
    answerTime: 90,
    tips_en: "⚠️ LOW PRIORITY - SKIP. Strategy: (1) These are low-priority modules with potentially negative marking. (2) If cannot confidently answer after audio ends, select one randomly and click next immediately. (3) Preserve time for WFD (Write from Dictation), which is 40-45 marks. Do NOT waste mental energy on MCQ.",
    tips_zh: "⚠️ 低优先级 - 跳过。策略：(1)这些是低优先级模块，可能有负面标记。(2)如果音频结束后无法自信地回答，随机选择一个并立即点击下一步。(3)为听写（Write from Dictation）节省时间，这是40-45分。不要浪费精力在多选题上。",
    content: {
      question: "Which of the following topics were discussed by the speaker?",
      options: [
        "The history of renewable energy",
        "The economic benefits of solar power",
        "The challenges of wind energy storage",
        "The role of government subsidies",
        "The decline of fossil fuels"
      ],
      correctAnswers: [1, 2]
    }
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.FILL_IN_THE_BLANKS_L,
    title_en: "Fill in the Blanks",
    title_zh: "填空",
    description_en: "You will hear a recording. The transcript of the recording appears on the screen. Some words are missing from the transcript. Type the missing words in the blanks.",
    description_zh: "您将听到一段录音。屏幕上会显示录音的文本。文本中缺少一些单词。请在空格中输入缺少的单词。",
    prepTime: 7,
    answerTime: 60,
    tips_en: "⭐ HIGH PRIORITY (12-15 marks, Listening & Writing). CRITICAL FOCUS: 100% ACCURATE SPELLING. Each blank = 2 marks (1 Listening, 1 Writing). Strategy: (1) Note words on erasable notebook as you listen. (2) Pay EXTREME attention to PLURAL/SINGULAR forms - misspelling = zero marks. (3) Transfer to response box. (4) Verify each word: article (a/an/the), tense (play/played), plurality (cat/cats). One spelling error = -1 mark. Accuracy is non-negotiable.",
    tips_zh: "⭐ 高优先级（12-15分，听力和写作）。关键重点：100%准确拼写。每个空白=2分（1听力，1写作）。策略：(1)边听边在可擦除笔记本上记录单词。(2)特别注意复数/单数形式 - 拼写错误=零分。(3)转移到回答框。(4)验证每个词：冠词(a/an/the)、时态(play/played)、复数形式(cat/cats)。一个拼写错误=-1分。准确性是不可协商的。",
    content: {
      text: "Today's lecture will cover the main principles of ____. It is a fundamental concept in economics that explains how consumers make ____. Understanding this is ____ to analyzing market behavior."
    }
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.MULTIPLE_CHOICE_SINGLE_ANSWER_L,
    title_en: "Multiple Choice, Single Answer",
    title_zh: "多项选择（单选）",
    description_en: "Listen to the recording and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
    description_zh: "听录音并选择正确的选项来回答多项选择题。只有一个答案是正确的。",
    prepTime: 5,
    answerTime: 90,
    tips_en: "⚠️ LOW PRIORITY. Strategy: (1) These are low-priority listening modules. (2) After audio ends, if you cannot quickly identify correct answer, select randomly. (3) Do not spend excessive time deliberating. (4) Remember: WFD (Write from Dictation) is where marks matter most. Spend thinking time there. MCQ is secondary.",
    tips_zh: "⚠️ 低优先级。策略：(1)这些是低优先级听力模块。(2)音频结束后，如果无法快速识别正确答案，随机选择。(3)不要花费过多时间思考。(4)记住：听写是最重要的标记所在。将思考时间花在那里。多选题是次要的。",
    content: {
      question: "What is the speaker's main purpose?",
      options: [
        "To argue against a popular theory",
        "To present the results of a new study",
        "To provide a historical overview of a topic",
        "To instruct the audience on a specific procedure"
      ],
      correctAnswers: [1]
    }
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.SELECT_MISSING_WORD,
    title_en: "Select Missing Word",
    title_zh: "选择缺失的单词",
    description_en: "You will hear a recording. At the end of the recording, the last word or group of words has been replaced by a beep. Select the option that you think completes the recording.",
    description_zh: "您将听到一段录音。在录音的结尾，最后一个词或词组被哔声取代。请选择您认为能完成录音的选项。",
    prepTime: 7,
    answerTime: 60,
    tips_en: "⭐ Can be attempted, but LOW PRIORITY if time-constrained. Strategy: (1) Read all options quickly before audio. (2) Listen for main points and flow of ideas. (3) Pay extra attention to last section before beep. (4) The correct option fits BOTH grammatically AND logically. (5) If unsure, guess - but only if time permits after focusing on WFD and L-FIB.",
    tips_zh: "⭐ 可以尝试，但如果时间有限则为低优先级。策略：(1)音频前快速阅读所有选项。(2)听主要观点和思路流程。(3)特别注意哔声前的最后部分。(4)正确选项在语法和逻辑上都适合。(5)如果不确定，在完成听写和L-FIB后猜测 - 但只在时间允许时。",
    content: {
      text: "The research concluded that regular exercise has a significant positive impact on both physical and mental health. Therefore, it is highly recommended that individuals incorporate some form of activity into their daily [...].",
      options: ["routine", "diet", "medication", "entertainment"],
      correctAnswers: [0]
    }
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.HIGHLIGHT_INCORRECT_WORDS,
    title_en: "Highlight Incorrect Words",
    title_zh: "标出错误单词",
    description_en: "You will hear a recording. Below is a transcript of the recording. Some words in the transcript differ from what the speaker said. Please click on the words that are different.",
    description_zh: "您将听到一段录音。下方是录音的文本。文本中的一些词与说话者所说的不同。请点击那些不同的词。",
    prepTime: 10,
    answerTime: 60,
    tips_en: "⭐ HIGH PRIORITY (12-15 marks, Listening & Reading). ⚠️ CRITICAL: HAS NEGATIVE MARKING (-1 for incorrect selection). Strategy: (1) Skim text quickly before audio to get general topic. (2) Place cursor at beginning of transcript. (3) Listen actively while reading. (4) Single-click ONLY on words you are 100% CERTAIN are incorrect. (5) If unsure, it's SAFER NOT TO CLICK. Precision matters - wrong click = -1 mark. Accuracy > Quantity.",
    tips_zh: "⭐ 高优先级（12-15分，听力和阅读）。⚠️关键：有负面标记（错误选择-1）。策略：(1)音频前快速浏览文本以了解总体主题。(2)将光标放在文本开头。(3)边听边积极阅读。(4)仅在100%确定词语错误时点击。(5)如果不确定，最好不要点击。精度重要 - 错误点击=-1分。准确度>数量。",
    content: {
      transcript: "The university's new library is a fantastic resource for students. It offers a vast collection of books and academic journals. The building itself is an architectural marvel, with spacious study areas and abundant natural light. Students have reported a significant improvement in their learning environment.",
      audioText: "The university's old library is a fantastic resource for students. It provides a vast collection of books and academic journals. The building itself is an architectural marvel, with large study areas and abundant natural light. Students have reported a significant improvement in their working environment."
    }
  },
  {
    section: QuestionSection.LISTENING,
    type: QuestionType.WRITE_FROM_DICTATION,
    title_en: "Write from Dictation",
    title_zh: "听写句子",
    description_en: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can.",
    description_zh: "您将听到一个句子。请在下方的框中一字不差地输入您听到的句子。尽可能多地写出句子内容。",
    prepTime: 7,
    answerTime: 60,
    tips_en: "🔴 MOST CRITICAL MODULE (40-45 marks, Listening & Writing). This SINGLE task heavily determines final Listening & Writing scores. Each correct word = 2 marks (1 Listening, 1 Writing). Strategy - THE EXTRA WORDS TECHNIQUE: (1) If unsure about article (a/the), tense (play/played), or plural (cat/cats), WRITE ALL POSSIBILITIES. (2) Example: Hear 'The cat played' → Write: 'A the cat cats play played'. (3) Computer awards marks for EVERY correct word, ignores incorrect additions. (4) No penalty for extras, only rewards for correct. (5) Be prepared, take notes, review before submitting.",
    tips_zh: "🔴 最关键的模块（40-45分，听力和写作）。这个单一任务严重影响最终听力和写作成绩。每个正确的词=2分（1听力，1写作）。策略 - 额外词汇技巧：(1)如果不确定冠词(a/the)、时态(play/played)或复数(cat/cats)，写出所有可能性。(2)例子：听到'The cat played' → 写：'A the cat cats play played'。(3)计算机为每个正确的词给分，忽略错误的附加词。(4)没有额外处罚，只奖励正确的词。(5)做好准备，记笔记，提交前检查。",
    content: {} // Audio prompt
  },
];
