/* =========================================================================
   ملف الامتحانات والأسئلة (exams.js)
   - لإضافة امتحان جديد بدون مسح الامتحانات القديمة:
     انسخ أي امتحان ({ id: ..., subjectId: ..., chapter: ..., questions: [...] })
     والصقه قبل علامة ] في آخر الملف مع تغيير id لاسم جديد مختلف.
   ========================================================================= */
window.ANGEZNY_EXAMS = [
      {
        id: 'exam-social-psych-ch1',
        subjectId: 'social-psych',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: مفهوم علم النفس الاجتماعي والتنشئة',
        questions: [
          { q: 'يهتم علم النفس الاجتماعي بدراسة سلوك الفرد من حيث:', options: ['تأثره وتأثيره في الآخرين والمواقف الاجتماعية', 'وظائف الأعضاء البيولوجية فقط', 'دراسة الصخور والطبقات الأرضية', 'الحسابات المالية للشركات'], correct: 0, explain: 'يركز علم النفس الاجتماعي على كيفية تأثر أفكار ومشاعر وسلوك الفرد بوجود الآخرين.' },
          { q: 'المقصود بـ "التنشئة الاجتماعية" هو:', options: ['العملية التي يكتسب بها الفرد قيم وثقافة مجتمعه', 'تغيير مكان السكن فقط', 'استخدام أجهزة الكمبيوتر الحديثة', 'ممارسة الرياضة البدنية'], correct: 0, explain: 'التنشئة الاجتماعية تنقل القيم والعادات واللغة للفرد منذ الطفولة ليتكيف مع مجتمعه.' },
          { q: 'من أهم مؤسسات التنشئة الاجتماعية الأولية للفرد:', options: ['الأسرة', 'البنوك التجارية', 'شركات الطيران', 'المصانع الكبرى'], correct: 0, explain: 'الأسرة هي البيئة الأولى التي يتعلم فيها الطفل القيم والسلوكيات الأساسية.' }
        ]
      },
      {
        id: 'exam-social-psych-ch2',
        subjectId: 'social-psych',
        chapter: 'الفصل الثاني',
        title: 'الفصل الثاني: الاتجاهات النفسية وتكوينها',
        questions: [
          { q: 'تُعد "الاتجاهات النفسية" استعداداً مكتسباً يوجه استجابة الفرد نحو موضوع معين بالقبول أو الرفض.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'الاتجاهات ليست فطرية بل تُكتسب عبر الخبرة والبيئة وتحدد موقف الفرد.' },
          { q: 'يتكون الاتجاه النفسي من ثلاثة مكونات رئيسية هي:', options: ['معرفي ووجداني وسلوكي', 'فيزيائي وكيميائي فقط', 'اقتصادي ومالي فقط', 'جغرافي وتاريخي فقط'], correct: 0, explain: 'المكون المعرفي يشمل الأفكار، والوجداني يشمل المشاعر، والسلوكي يشمل التصرف الفعلي.' }
        ]
      },
      {
        id: 'exam-modern-phil-ch1',
        subjectId: 'modern-philosophy',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: نشأة الفلسفة الحديثة وديكارت',
        questions: [
          { q: 'يُعرف الفيلسوف رينيه ديكارت بمقولته الشهيرة:', options: ['أنا أفكر إذن أنا موجود', 'المادة لا تفنى ولا تستحدث', 'البقاء للأصلح', 'الإنسان مدني بطبعه فقط'], correct: 0, explain: 'استخدم ديكارت الشك المنهجي للوصول إلى يقين أول وهو وجود الذات المفكرة.' },
          { q: 'تركز المدرسة التجريبية في الفلسفة الحديثة على أن مصدر المعرفة الأساسي هو:', options: ['التجربة والحواس', 'الأحلام فقط', 'الوراثة الجينية', 'الخيال الشعري'], correct: 0, explain: 'يرى التجريبيون مثل جون لوك أن العقل يولد كصفحة بيضاء وتخط فيها التجربة الحسية المعرفة.' },
          { q: 'ارتبطت الفلسفة الحديثة بنهضة التفكير العلمي والاعتماد على العقل والمنهج.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'بدأت الفلسفة الحديثة بالتحرر من التقليد والتركيز على العقل والمنهج العلمي.' }
        ]
      },
      {
        id: 'exam-soc-ai-ch1',
        subjectId: 'soc-ai',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: الذكاء الاصطناعي والتحولات الاجتماعية',
        questions: [
          { q: 'يدرس علم الاجتماع والذكاء الاصطناعي بشكل أساسي:', options: ['تأثير الأنظمة الذكية على العمل والعلاقات والمجتمع', 'كيفية تصنيع الأسلاك النحاسية فقط', 'تاريخ الحضارات القديمة', 'تشريح النباتات'], correct: 0, explain: 'يهتم هذا المجال بآثار الخوارزميات والذكاء الاصطناعي على الوظائف والخصوصية والعدالة الاجتماعية.' },
          { q: 'مصطلح "التحيز الخوارزمي" يعني:', options: ['إنتاج الذكاء الاصطناعي لقرارات غير عادلة بسبب بيانات تدريب متحيزة', 'سرعة الاتصال بالإنترنت', 'زيادة سعة بطارية الهاتف', 'تغيير ألوان الشاشة'], correct: 0, explain: 'تتعلم الأنظمة الذكية من البيانات، وإذا كانت البيانات منحازة فإنها تعكس نفس التحيز.' },
          { q: 'تؤثر الأتمتة والذكاء الاصطناعي على طبيعة سوق العمل وتُنشئ مهارات ووظائف جديدة.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'الأتمتة تغيّر شكل بعض الوظائف التقليدية وفي المقابل تخلق مجالات عمل رقمية جديدة.' }
        ]
      },
      {
        id: 'exam-ict-ch1',
        subjectId: 'ict',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: أساسيات تكنولوجيا المعلومات والشبكات',
        questions: [
          { q: 'يرمز اختصار ICT إلى:', options: ['تكنولوجيا المعلومات والاتصالات', 'نظام النقل الدولي', 'المركز التجاري العالمي', 'قواعد اللغة الإنجليزية'], correct: 0, explain: 'ICT هو اختصار لـ Information and Communication Technology.' },
          { q: 'من أمثلة التخزين السحابي (Cloud Storage) التي تتيح حفظ الملفات عبر الإنترنت:', options: ['Google Drive', 'لوحة المفاتيح', 'الطابعة الليزر', 'شاشة العرض'], correct: 0, explain: 'Google Drive خدمة تخزين سحابي تحفظ الملفات على خوادم الإنترنت للوصول إليها من أي جهاز.' },
          { q: 'بروتوكول HTTPS يوفّر طبقة أمان وتشفير للبيانات المتبادلة عبر الويب مقارنة بـ HTTP.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'حرف S في HTTPS يشير إلى Secure أي اتصال مشفر يحمي بيانات المستخدم.' }
        ]
      },
      {
        id: 'exam-intro-soc-ch1',
        subjectId: 'intro-soc',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: نشأة وموضوع علم الاجتماع',
        questions: [
          { q: 'يدرس علم الاجتماع بشكل رئيسي:', options: ['المجتمع الإنساني والظواهر والعلاقات الاجتماعية', 'حركة الكواكب والنجوم', 'التفاعلات الكيميائية في المعمل', 'برمجة ألعاب الفيديو'], correct: 0, explain: 'علم الاجتماع هو العلم الذي يدرس البناء الاجتماعي والتفاعلات والمؤسسات داخل المجتمع.' },
          { q: 'يُعد العالم العربي عبد الرحمن بن خلدون من أوائل المؤسسين لعلم العمران البشري (الاجتماع).', options: ['صحيح', 'خطأ'], correct: 0, explain: 'وضع ابن خلدون في مقدمته أسس دراسة العمران البشري وتطور المجتمعات.' },
          { q: 'من أمثلة المؤسسات الاجتماعية الأساسية في أي مجتمع:', options: ['الأسرة والتعليم والاقتصاد', 'المعادن والصخور', 'الغلاف الجوي', 'المحيطات'], correct: 0, explain: 'المؤسسات الاجتماعية هي النظم المنظمة لحياة الأفراد مثل الأسرة والمدرسة والاقتصاد.' }
        ]
      },
      {
        id: 'exam-social-stats-ch1',
        subjectId: 'social-stats',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: مقاييس النزعة المركزية والعينات',
        questions: [
          { q: 'المتوسط الحسابي لمجموعة القيم (4، 6، 8) هو:', options: ['6', '4', '8', '18'], correct: 0, explain: 'المتوسط الحسابي = مجموع القيم ÷ عددها = (4 + 6 + 8) ÷ 3 = 6.' },
          { q: 'القيمة الأكثر تكراراً في مجموعة من البيانات تُسمى:', options: ['المنوال', 'المدى', 'العينة العشوائية', 'الانحراف'], correct: 0, explain: 'المنوال (Mode) هو القيمة التي تتكرر أكثر من غيرها في البيانات.' },
          { q: 'تُستخدم "العينة" في البحث الاجتماعي لتمثيل المجتمع الأصلي عندما يصعب دراسة جميع أفراده.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'العينة توفر الوقت والجهد وتسمح بتعميم النتائج إذا اختيرت بطريقة علمية سليمة.' }
        ]
      },
      {
        id: 'exam-arab-society-ch1',
        subjectId: 'arab-society',
        chapter: 'الفصل الأول',
        title: 'الفصل الأول: المقومات الثقافية والتحولات المعاصرة',
        questions: [
          { q: 'من أبرز المقومات الثقافية المشتركة التي تجمع المجتمع العربي:', options: ['اللغة العربية والتاريخ المشترك', 'المناخ القطبي البارد', 'استخدام عملة واحدة فقط', 'العزلة الجغرافية التامة'], correct: 0, explain: 'تمثل اللغة العربية والتاريخ والتراث الثقافي أبرز الروابط المشتركة بين المجتمعات العربية.' },
          { q: 'ساهمت التحولات الرقمية ووسائل التواصل في تغيير أنماط التفاعل الاجتماعي داخل المجتمع العربي المعاصر.', options: ['صحيح', 'خطأ'], correct: 0, explain: 'أثرت التكنولوجيا الحديثة بشكل مباشر في التواصل والتعليم والعمل والثقافة اليومية.' }
        ]
      },
      {
        id: 'exam-euro-lang-unit1',
        subjectId: 'euro-lang',
        chapter: 'الوحدة الأولى',
        title: 'لغة أوروبية — الوحدة الأولى: Social / Professional Life (شامل)',
        questions: [
          { q: 'Which verb collocates correctly with "a musical instrument"?', options: ['play', 'do', 'spend', 'eat'], correct: 0, explain: 'الفعل play يأتي مع الرياضة والآلات الموسيقية والألعاب (play a musical instrument).' },
          { q: 'We usually ______ a barbecue at the weekend.', options: ['have', 'go', 'play', 'lend'], correct: 0, explain: 'المتلازمة الصحيحة هي have a barbecue (يقيم حفل شواء).' },
          { q: 'What does "Voluntary work" mean?', options: ['Work done by choice without pay', 'Work forced by a manager for high pay', 'An unexpected gift from a friend', 'Sleeping at least 7 hours'], correct: 0, explain: 'Voluntary تعني تطوعي، أي عمل يتم باختيارك وبدون أجر.' },
          { q: 'A "Habit" is:', options: ['A usual way of behaving done regularly', 'A sudden wall of snow', 'A chance to do something once', 'A feeling of danger'], correct: 0, explain: 'Habit تعني عادة أو طريقة معتادة في التصرف بانتظام.' },
          { q: 'Which sentence asks a correct Subject Question (سؤال عن الفاعل)?', options: ['Who exercises every day?', 'Who does exercise every day?', 'Who did exercises every day?', 'Who do exercise every day?'], correct: 0, explain: 'في سؤال الفاعل بـ Who أو What لا نستخدم do/does/did ويبقى ترتيب الجملة كما هو.' },
          { q: 'Why ______ he left the office early?', options: ['has', 'does', 'did', 'do'], correct: 0, explain: 'مع الفعل المساعد has في الأزمنة التامة نستخدم has مباشرة ولا نستخدم does/did.' },
          { q: 'She ______ go to school yesterday because she was tired.', options: ["didn't", "didn't went", "doesn't", "wasn't"], correct: 0, explain: 'في نفي الماضي البسيط نستخدم didn’t وبعدها الفعل في المصدر (go) بدون إضافات.' },
          { q: 'Choose the correct past form of "study":', options: ['studied', 'studyed', 'studdied', 'studying'], correct: 0, explain: 'إذا انتهى الفعل بحرف ساكن + y نحذف y ونضيف ied (study → studied).' },
          { q: 'It was raining, ______ we stayed at home.', options: ['so', 'but', 'which', 'because of'], correct: 0, explain: 'نستخدم so لربط السبب بالنتيجة (لذلك)، بينما but للتناقض.' },
          { q: 'She studied hard, ______ she didn’t pass the exam.', options: ['but', 'so', 'and', 'then'], correct: 0, explain: 'نستخدم but (لكن) للربط بين فكرتين متناقضتين.' },
          { q: 'What does "Borrow money" mean?', options: ['To take money with the intention of returning it later', 'To give money permanently as a gift', 'To spend money on clothes', 'To earn a high salary'], correct: 0, explain: 'Borrow تعني يستلف مؤقتاً ليردها لاحقاً، بينما lend تعني يُقرض.' },
          { q: 'Which question word is used for a choice between specific options?', options: ['Which', 'What', 'When', 'How often'], correct: 0, explain: 'نستخدم Which للاختيار بين خيارات محددة، أما What فللسؤال العام.' }
        ]
      },
      {
        id: 'exam-euro-lang-unit2',
        subjectId: 'euro-lang',
        chapter: 'الوحدة الثانية',
        title: 'لغة أوروبية — الوحدة الثانية: Work-Life Balance (شامل)',
        questions: [
          { q: 'Look! The children ______ in the garden right now.', options: ['are playing', 'play', 'played', 'playing'], correct: 0, explain: 'مع كلمة Look أو حدث يقع الآن نستخدم المضارع المستمر (am/is/are + verb-ing).' },
          { q: 'I ______ in Cairo this week because of a temporary project.', options: ['am working', 'work', 'worked', 'works'], correct: 0, explain: 'نستخدم المضارع المستمر للتعبير عن وضع مؤقت (temporary) مثل this week.' },
          { q: 'Choose the correct -ing form of the verb "tie":', options: ['tying', 'tieing', 'tyeing', 'tiing'], correct: 0, explain: 'الأفعال المنتهية بـ (ie) مثل die/lie/tie تتحول إلى (y) قبل إضافة ing.' },
          { q: 'Choose the correct -ing form of the verb "swim":', options: ['swimming', 'swiming', 'swimmng', 'swimeing'], correct: 0, explain: 'في الأفعال القصيرة المنتهية بساكن قبله متحرك (CVC) نضاعف الحرف الأخير (swim → swimming).' },
          { q: 'Who is a "Personal Trainer"?', options: ['A person who helps clients improve their physical fitness safely', 'A person who designs clothes and accessories', 'A person who flies a commercial aircraft', 'A specialist who gives advice on computer systems'], correct: 0, explain: 'Personal Trainer هو المدرب البدني الشخصي لتحسين اللياقة بأمان.' },
          { q: 'What does "Retail" mean?', options: ['Selling goods directly to the public', 'Flying in bad weather', 'Attending business meetings', 'Rescuing climbers in trouble'], correct: 0, explain: 'Retail تعني قطاع التجزئة أو البيع المباشر للجمهور.' },
          { q: 'In "The Mountain Rescuers", what does Hartmann say is the best thing about the job?', options: ['Saving lives is its own reward', 'Getting long holidays', 'Receiving big tips from climbers', 'Working in a warm office'], correct: 0, explain: 'قال هارتمان إن إنقاذ الأرواح هو مكافأة بحد ذاته (Saving lives is its own reward).' },
          { q: 'Why do the mountain rescuers sometimes get angry with climbers?', options: ['Because climbers risk their lives by venturing unprepared', 'Because climbers don’t pay them', 'Because climbers fly helicopters', 'Because climbers stay calm in emergencies'], correct: 0, explain: 'يغضب المنقذون لأن المتسلقين يخاطرون بحياتهم بالخروج بدون استعداد.' },
          { q: 'According to Schmidt, what do rescued people hardly ever do?', options: ['Say thank you', 'Panic on the mountain', 'Call emergency services', 'Ski down the mountain'], correct: 0, explain: 'ذكر شميت أن الأشخاص الذين يتم إنقاذهم نادراً ما يقولون شكراً (hardly ever say thank you).' },
          { q: 'What is an "Avalanche"?', options: ['A sudden wall of snow', 'A dangerous computer virus', 'A routine business meeting', 'A type of musical instrument'], correct: 0, explain: 'Avalanche تعني انهيار جليدي (جدار مفاجئ من الثلج).' },
          { q: 'Teachers often have to ______ problems in class.', options: ['deal with', 'report to', 'fly', 'tie'], correct: 0, explain: 'الفعل المركب deal with يعني يتعامل مع (مشاكل أو عملاء).' },
          { q: 'A typical day for me involves ______ meetings.', options: ['attending', 'attend', 'attended', 'to attending'], correct: 0, explain: 'الفعل involves يأتي بعده الفعل مضافاً له (ing) مثل attending.' }
        ]
      }
    ];
