// Кольори залоз (стабільні, біологічно осмислені)
const glandColors = {
    pituitary: { base: '#9b59b6', name: 'Фіолетовий', hex: '#9b59b6' },      // Гіпофіз - фіолетовий
    pineal: { base: '#7b68ee', name: 'Світло-фіолетовий', hex: '#7b68ee' },  // Епіфіз - світло-фіолетовий (виправлено)
    thyroid: { base: '#00bcd4', name: 'Бірюзовий', hex: '#00bcd4' },         // Щитоподібна - бірюзовий
    parathyroid: { base: '#4fc3f7', name: 'Світло-блакитний', hex: '#4fc3f7' }, // Паращитоподібні - світло-блакитний
    adrenal: { base: '#ff9800', name: 'Помаранчевий', hex: '#ff9800' },      // Наднирники - помаранчевий
    pancreas: { base: '#ffeb3b', name: 'Жовтий', hex: '#ffeb3b' },            // Підшлункова - жовтий
    thymus: { base: '#4caf50', name: 'Зелений', hex: '#4caf50' },             // Тимус - зелений
    gonads: { base: '#e91e63', name: 'Рожевий/Синій', hex: '#e91e63' }       // Статеві - рожевий/синій
};

// Дані про гормони та їх взаємодії
const hormoneData = {
    // Гіпофіз
    ACTH: {
        name: 'АКТГ (Адренокортикотропний гормон)',
        fullName: 'Адренокортикотропний гормон',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: 'adrenal',
        targetHormone: 'Cortisol',
        feedbackType: 'negative',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (ACTH-рецептор)',
        targetOrgans: ['кора наднирників'],
        cellularEffects: ['стимуляція синтезу кортизолу', 'активація стероїдогенезу', 'мобілізація ліпідів'],
        symptoms: {
            hypo: [
                {
                    name: 'Втома',
                    cause: 'Зниження АКТГ → зниження кортизолу → порушення енергетичного метаболізму',
                    system: 'ендокринна, нервова',
                    severity: 'ранні прояви'
                },
                {
                    name: 'Гіпотензія',
                    cause: 'Недостатність кортизолу → порушення водно-сольового балансу → зниження артеріального тиску',
                    system: 'серцево-судинна',
                    severity: 'прогресуючі'
                },
                {
                    name: 'Слабкість',
                    cause: 'Катаболізм білків → зменшення м\'язової маси → м\'язова слабкість',
                    system: 'опорно-рухова',
                    severity: 'ранні прояви'
                }
            ],
            hyper: [
                {
                    name: 'Синдром Кушинга',
                    cause: 'Підвищений АКТГ → надмірна продукція кортизолу → накопичення жиру на тулубі',
                    system: 'ендокринна',
                    severity: 'тяжкі системні наслідки'
                },
                {
                    name: 'Остеопороз',
                    cause: 'Високий кортизол → пригнічення остеобластів → руйнування кісткової тканини',
                    system: 'опорно-рухова',
                    severity: 'тяжкі системні наслідки'
                }
            ]
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень АКТГ в крові', 'Рівень кортизолу', 'Дексаметазонова проба', 'МРТ гіпофіза'],
            physiologicalIndicators: ['Артеріальний тиск', 'Рівень глюкози', 'Електроліти (Na, K)'],
            warning: 'Не приймайте препарати кортизолу без призначення лікаря'
        }
    },
    TSH: {
        name: 'ТТГ (Тиреотропний гормон)',
        fullName: 'Тиреотропний гормон',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: 'thyroid',
        targetHormone: 'T4',
        feedbackType: 'negative',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (TSH-рецептор)',
        targetOrgans: ['щитоподібна залоза'],
        cellularEffects: ['стимуляція синтезу Т4 та Т3', 'збільшення розміру щитоподібної залози', 'активація тироїдної пероксидази'],
        symptoms: {
            hypo: [
                {
                    name: 'Вторинний гіпотиреоз',
                    cause: 'Зниження ТТГ → недостатня стимуляція щитоподібної залози → зниження Т4',
                    system: 'ендокринна, метаболічна',
                    severity: 'тяжкі системні наслідки'
                }
            ],
            hyper: [
                {
                    name: 'Гіпертиреоз',
                    cause: 'Підвищений ТТГ → надмірна стимуляція щитоподібної залози → підвищення Т4',
                    system: 'ендокринна, метаболічна',
                    severity: 'тяжкі системні наслідки'
                }
            ]
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень ТТГ', 'Рівень Т4', 'Рівень Т3', 'МРТ гіпофіза'],
            physiologicalIndicators: ['Рівень Т4', 'Розмір щитоподібної залози'],
            warning: 'ТТГ є чутливим індикатором функції щитоподібної залози'
        }
    },
    GH: {
        name: 'СТГ',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'none',
        symptoms: {
            hypo: ['Карликовість у дітей', 'Зниження м\'язової маси'],
            hyper: ['Гігантизм у дітей', 'Акромегалія у дорослих']
        }
    },
    Prolactin: {
        name: 'Пролактин',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'none',
        symptoms: {
            hypo: ['Порушення лактації'],
            hyper: ['Галакторея', 'Безпліддя', 'Порушення менструального циклу']
        }
    },
    ADH: {
        name: 'Вазопресин',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'none',
        symptoms: {
            hypo: ['Нецукровий діабет', 'Зневоднення', 'Поліурія'],
            hyper: ['Синдром неадекватної секреції АДГ', 'Гіпонатріємія']
        }
    },
    FSH: {
        name: 'ФСГ',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: 'gonads',
        targetHormone: 'Estrogen',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Порушення менструального циклу', 'Безпліддя'],
            hyper: ['Передчасна менопауза', 'Порушення овуляції']
        }
    },
    LH: {
        name: 'ЛГ',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: 'gonads',
        targetHormone: 'Testosterone',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Порушення овуляції', 'Зниження тестостерону'],
            hyper: ['Синдром полікістозних яєчників']
        }
    },
    
    // Щитоподібна залоза
    T3: {
        name: 'Т3',
        gland: 'thyroid',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'TSH',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Гіпотиреоз', 'Втома', 'Збільшення ваги', 'Холодність'],
            hyper: ['Гіпертиреоз', 'Серцебиття', 'Втрата ваги', 'Тремор']
        }
    },
    T4: {
        name: 'Т4 (Тироксин)',
        fullName: 'Тироксин (тетрайодтиронін)',
        gland: 'thyroid',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'TSH',
        feedbackType: 'negative',
        type: 'похідний амінокислот (тиронін)',
        mechanism: 'внутрішньоклітинний рецептор (тироїдний рецептор)',
        targetOrgans: ['всі тканини організму', 'головний мозок', 'серце', 'печінка'],
        cellularEffects: ['підвищення метаболізму', 'активація транскрипції генів', 'регуляція росту та розвитку', 'термогенез'],
        symptoms: {
            hypo: [
                {
                    name: 'Гіпотиреоз',
                    cause: 'Недостатність Т4 → зниження базального метаболізму → уповільнення всіх процесів',
                    system: 'метаболічна, нервова, серцево-судинна',
                    severity: 'тяжкі системні наслідки'
                },
                {
                    name: 'Втома',
                    cause: 'Зниження метаболізму → недостатність енергії для клітин → втома',
                    system: 'нервова, метаболічна',
                    severity: 'ранні прояви'
                },
                {
                    name: 'Збільшення ваги',
                    cause: 'Зниження метаболізму → зменшення витрати енергії → накопичення жиру',
                    system: 'метаболічна',
                    severity: 'прогресуючі'
                }
            ],
            hyper: [
                {
                    name: 'Гіпертиреоз',
                    cause: 'Надмірний Т4 → підвищення метаболізму → прискорення всіх процесів',
                    system: 'метаболічна, серцево-судинна, нервова',
                    severity: 'тяжкі системні наслідки'
                },
                {
                    name: 'Серцебиття',
                    cause: 'Підвищений метаболізм → збільшення потреби в кисні → прискорення серцевого ритму',
                    system: 'серцево-судинна',
                    severity: 'ранні прояви'
                },
                {
                    name: 'Втрата ваги',
                    cause: 'Підвищений метаболізм → збільшення витрати енергії → втрата ваги',
                    system: 'метаболічна',
                    severity: 'прогресуючі'
                }
            ]
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень Т4 вільний', 'Рівень ТТГ', 'Рівень Т3', 'Антитіла до тироїдної пероксидази'],
            physiologicalIndicators: ['Базальний метаболізм', 'Частота серцевих скорочень', 'Температура тіла'],
            warning: 'Не приймайте препарати тироїдних гормонів без призначення лікаря'
        }
    },
    
    // Паращитоподібні
    PTH: {
        name: 'ПТГ',
        gland: 'parathyroid',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'calcium',
        symptoms: {
            hypo: ['Гіпокальціємія', 'Тетанія', 'Судоми'],
            hyper: ['Гіперкальціємія', 'Остеопороз', 'Кам\'яність нирок']
        }
    },
    
    // Наднирники
    Cortisol: {
        name: 'Кортизол',
        fullName: 'Кортизол (глюкокортикоїд)',
        gland: 'adrenal',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'ACTH',
        feedbackType: 'negative',
        type: 'стероїдний',
        mechanism: 'внутрішньоклітинний рецептор (глюкокортикоїдний рецептор)',
        targetOrgans: ['печінка', 'м\'язи', 'жирова тканина', 'імунна система'],
        cellularEffects: ['активація глюконеогенезу', 'катаболізм білків', 'пригнічення імунної відповіді', 'регуляція стресу'],
        symptoms: {
            hypo: [
                {
                    name: 'Хвороба Аддісона',
                    cause: 'Недостатність кортизолу → порушення адаптації до стресу → системна недостатність',
                    system: 'ендокринна, нервова, серцево-судинна',
                    severity: 'тяжкі системні наслідки'
                },
                {
                    name: 'Втома',
                    cause: 'Зниження кортизолу → порушення глюконеогенезу → недостатність енергії',
                    system: 'нервова, метаболічна',
                    severity: 'ранні прояви'
                }
            ],
            hyper: [
                {
                    name: 'Синдром Кушинга',
                    cause: 'Підвищений кортизол → накопичення жиру на тулубі → характерний вигляд',
                    system: 'ендокринна, метаболічна',
                    severity: 'тяжкі системні наслідки'
                },
                {
                    name: 'Остеопороз',
                    cause: 'Високий кортизол → пригнічення остеобластів → руйнування кісткової тканини',
                    system: 'опорно-рухова',
                    severity: 'тяжкі системні наслідки'
                }
            ]
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень кортизолу в крові', 'Рівень АКТГ', 'Дексаметазонова проба', 'МРТ наднирників'],
            physiologicalIndicators: ['Артеріальний тиск', 'Рівень глюкози', 'Електроліти', 'Щільність кісткової тканини'],
            warning: 'Не приймайте препарати кортизолу без призначення лікаря'
        }
    },
    Aldosterone: {
        name: 'Альдостерон',
        gland: 'adrenal',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'renin-angiotensin',
        symptoms: {
            hypo: ['Гіпонатріємія', 'Гіперкаліємія', 'Гіпотензія'],
            hyper: ['Гіпернатріємія', 'Гіпокаліємія', 'Гіпертензія', 'М\'язова слабкість']
        }
    },
    Adrenaline: {
        name: 'Адреналін',
        gland: 'adrenal',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'stress',
        symptoms: {
            hypo: ['Знижена реакція на стрес'],
            hyper: ['Тахікардія', 'Тремор', 'Тривожність', 'Підвищений тиск']
        }
    },
    
    // Підшлункова залоза
    Insulin: {
        name: 'Інсулін',
        fullName: 'Інсулін (пептидний гормон)',
        gland: 'pancreas',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pancreas',
        targetHormone: 'Glucagon',
        feedbackType: 'negative',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (інсуліновий рецептор)',
        targetOrgans: ['печінка', 'м\'язи', 'жирова тканина'],
        cellularEffects: ['транспорт глюкози в клітини', 'синтез глікогену', 'пригнічення глюконеогенезу', 'синтез білків'],
        symptoms: {
            hypo: [
                {
                    name: 'Гіперглікемія',
                    cause: 'Недостатність інсуліну → глюкоза не потрапляє в клітини → підвищення рівня глюкози в крові',
                    system: 'метаболічна',
                    severity: 'прогресуючі'
                },
                {
                    name: 'Цукровий діабет 2 типу',
                    cause: 'Хронічна гіперглікемія → ушкодження судин → системні ускладнення',
                    system: 'серцево-судинна, нервова, ниркова',
                    severity: 'тяжкі системні наслідки'
                }
            ],
            hyper: [
                {
                    name: 'Гіпоглікемія',
                    cause: 'Надмірний інсулін → швидке поглинання глюкози клітинами → зниження рівня глюкози в крові',
                    system: 'нервова',
                    severity: 'ранні прояви'
                },
                {
                    name: 'Втрата свідомості',
                    cause: 'Критична гіпоглікемія → недостатність глюкози для мозку → порушення функції ЦНС',
                    system: 'нервова',
                    severity: 'тяжкі системні наслідки'
                }
            ]
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень інсуліну', 'Рівень глюкози натще', 'Глікований гемоглобін (HbA1c)', 'Тест на толерантність до глюкози'],
            physiologicalIndicators: ['Рівень глюкози в крові', 'Індекс маси тіла', 'Артеріальний тиск'],
            warning: 'Не приймайте інсулін без призначення лікаря - це може бути небезпечно'
        }
    },
    Glucagon: {
        name: 'Глюкагон',
        gland: 'pancreas',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pancreas',
        targetHormone: 'Insulin',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Гіпоглікемія'],
            hyper: ['Гіперглікемія']
        }
    },
    
    // Статеві гормони
    Estrogen: {
        name: 'Естроген',
        gland: 'gonads',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'FSH',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Остеопороз', 'Порушення менструального циклу', 'Сухість шкіри'],
            hyper: ['Тромбози', 'Рак молочної залози', 'Набряки']
        }
    },
    Progesterone: {
        name: 'Прогестерон',
        gland: 'gonads',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'LH',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Порушення вагітності', 'Порушення циклу'],
            hyper: ['Сонливість', 'Набряки', 'Депресія']
        }
    },
    Testosterone: {
        name: 'Тестостерон',
        gland: 'gonads',
        normalRange: { min: 80, max: 120 },
        targetGland: 'pituitary',
        targetHormone: 'LH',
        feedbackType: 'negative',
        symptoms: {
            hypo: ['Зниження лібідо', 'Еректильна дисфункція', 'Втрата м\'язів'],
            hyper: ['Агресивність', 'Акне', 'Випадіння волосся']
        }
    },
    
    // Епіфіз
    Melatonin: {
        name: 'Мелатонін',
        fullName: 'Мелатонін',
        gland: 'pineal',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'circadian',
        type: 'похідний амінокислот (триптофан)',
        mechanism: 'мембранний рецептор (мелатоніновий рецептор)',
        targetOrgans: ['головний мозок', 'сетівка'],
        cellularEffects: ['регуляція циркадних ритмів', 'пригнічення активності', 'підготовка до сну'],
        symptoms: {
            hypo: ['Порушення сну', 'Безсоння', 'Десинхроноз'],
            hyper: ['Сонливість', 'Депресія']
        }
    },
    
    // Додаткові гормони
    Oxytocin: {
        name: 'Окситоцин',
        fullName: 'Окситоцин',
        gland: 'pituitary',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'none',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (окситоциновий рецептор)',
        targetOrgans: ['матка', 'молочні залози', 'головний мозок'],
        cellularEffects: ['скорочення м\'язів матки', 'стимуляція лактації', 'соціальна прив\'язаність'],
        symptoms: {
            hypo: ['Порушення пологів', 'Порушення лактації', 'Соціальні порушення'],
            hyper: ['Передчасні пологи', 'Гіперлактація']
        },
        medicalInfo: {
            specialist: 'Ендокринолог, Гінеколог',
            tests: ['Рівень окситоцину в крові'],
            physiologicalIndicators: ['Тонус матки', 'Лактація'],
            warning: 'Окситоцин використовується в медицині для стимуляції пологів під контролем лікаря'
        }
    },
    
    Calcitonin: {
        name: 'Кальцитонін',
        fullName: 'Кальцитонін',
        gland: 'thyroid',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'calcium',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (кальцитоніновий рецептор)',
        targetOrgans: ['кістки', 'нирки'],
        cellularEffects: ['пригнічення остеокластів', 'зниження рівня кальцію в крові', 'збільшення виділення кальцію нирками'],
        symptoms: {
            hypo: ['Підвищення рівня кальцію'],
            hyper: ['Гіпокальціємія', 'Порушення мінералізації кісток']
        },
        medicalInfo: {
            specialist: 'Ендокринолог',
            tests: ['Рівень кальцитоніну', 'Рівень кальцію', 'Рівень ПТГ'],
            physiologicalIndicators: ['Рівень кальцію в крові', 'Щільність кісткової тканини'],
            warning: 'Кальцитонін використовується як маркер медулярного раку щитоподібної залози'
        }
    },
    
    Noradrenaline: {
        name: 'Норадреналін',
        fullName: 'Норадреналін (норепінефрин)',
        gland: 'adrenal',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'stress',
        type: 'похідний амінокислот (тирозин)',
        mechanism: 'мембранний рецептор (α- та β-адренорецептори)',
        targetOrgans: ['серце', 'судини', 'головний мозок'],
        cellularEffects: ['звуження судин', 'підвищення артеріального тиску', 'підвищення уваги'],
        symptoms: {
            hypo: ['Гіпотензія', 'Знижена увага'],
            hyper: ['Гіпертензія', 'Тривожність', 'Підвищена увага']
        },
        medicalInfo: {
            specialist: 'Ендокринолог, Кардіолог',
            tests: ['Рівень норадреналіну в крові', 'Рівень адреналіну'],
            physiologicalIndicators: ['Артеріальний тиск', 'Частота серцевих скорочень'],
            warning: 'Норадреналін використовується в медицині для підвищення артеріального тиску'
        }
    },
    
    Somatostatin: {
        name: 'Соматостатин',
        fullName: 'Соматостатин',
        gland: 'pancreas',
        normalRange: { min: 80, max: 120 },
        targetGland: null,
        feedbackType: 'inhibitory',
        type: 'пептидний',
        mechanism: 'мембранний рецептор (соматостатиновий рецептор)',
        targetOrgans: ['підшлункова залоза', 'шлунок', 'кишечник', 'гіпофіз'],
        cellularEffects: ['пригнічення секреції інсуліну', 'пригнічення секреції глюкагону', 'пригнічення секреції СТГ'],
        symptoms: {
            hypo: ['Підвищена секреція інсуліну', 'Гіпоглікемія'],
            hyper: ['Знижена секреція інсуліну', 'Гіперглікемія', 'Порушення травлення']
        },
        medicalInfo: {
            specialist: 'Ендокринолог, Гастроентеролог',
            tests: ['Рівень соматостатину', 'Рівень інсуліну', 'Рівень глюкагону'],
            physiologicalIndicators: ['Рівень глюкози', 'Секреція шлункового соку'],
            warning: 'Соматостатин використовується в медицині для лікування деяких ендокринних пухлин'
        }
    }
};

// Поточний стан симуляції
let simulationState = {
    gender: 'female',
    age: 30,
    hormones: {},
    symptoms: [],
    feedbackChains: [],
    selectedGland: null,
    modifiedHormones: new Set(), // Гормони, які були змінені в експерименті
    experimentApplied: false
};

// Ініціалізація
document.addEventListener('DOMContentLoaded', () => {
    initializeSimulation();
    setupEventListeners();
    updateVisualization();
});

function initializeSimulation() {
    // Ініціалізуємо всі гормони на 100%
    Object.keys(hormoneData).forEach(hormone => {
        simulationState.hormones[hormone] = 100;
    });
    
    // КРИТИЧНО: приховуємо ВСІ гормони при ініціалізації
    document.querySelectorAll('.hormone-group').forEach(group => {
        group.classList.add('hidden');
        group.style.display = 'none';
    });
    
    // Приховуємо hormone-controls
    const hormoneControls = document.querySelector('.hormone-controls');
    if (hormoneControls) {
        hormoneControls.style.display = 'none';
    }
    
    // Налаштування вибору залози
    document.querySelectorAll('.gland-select-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const gland = e.target.closest('.gland-select-btn').dataset.gland;
            selectGland(gland);
        });
    });
    
    // Налаштування повзунків (тільки для видимих гормонів)
    document.querySelectorAll('.hormone-range').forEach(slider => {
        slider.addEventListener('input', (e) => {
            // КРИТИЧНО: перевірка 1 - чи є обрана залоза
            if (simulationState.selectedGland === null) {
                return; // Немає обраної залози - ігноруємо
            }
            
            const hormone = slider.closest('.hormone-slider').dataset.hormone;
            const value = parseInt(e.target.value);
            
            // КРИТИЧНО: перевірка 2 - чи гормон належить обраній залозі
            const data = hormoneData[hormone];
            if (!data) return;
            
            if (data.gland !== simulationState.selectedGland) {
                // Гормон не належить обраній залозі - ігноруємо
                return;
            }
            
            // КРИТИЧНО: перевірка 3 - чи гормон-група видима
            const hormoneGroup = slider.closest('.hormone-group');
            if (!hormoneGroup || hormoneGroup.classList.contains('hidden')) {
                return; // Приховані гормони не обробляються
            }
            
            // КРИТИЧНО: перевірка 4 - чи група належить обраній залозі
            if (hormoneGroup.dataset.gland !== simulationState.selectedGland) {
                return; // Група не належить обраній залозі
            }
            
            // Всі перевірки пройдено - оновлюємо значення
            updateHormoneValue(hormone, value);
            
            // Оновлюємо в пам'яті
            simulationState.hormones[hormone] = value;
            
            // Додаємо/видаляємо з modifiedHormones ТІЛЬКИ якщо гормон належить обраній залозі
            if (value !== 100) {
                simulationState.modifiedHormones.add(hormone);
            } else {
                simulationState.modifiedHormones.delete(hormone);
            }
            
            // Оновлюємо панель поточних змін та індикатори
            updateCurrentChangesPanel();
            updateGlandSelectionIndicators();
        });
    });
    
    // Налаштування статі та віку
    document.getElementById('gender-select').addEventListener('change', (e) => {
        simulationState.gender = e.target.value;
        updateGonadsLabel();
    });
    
    document.getElementById('age-input').addEventListener('input', (e) => {
        simulationState.age = parseInt(e.target.value);
    });
    
    // Кнопки лабораторії
    document.getElementById('back-to-glands-btn')?.addEventListener('click', () => {
        backToGlandSelection();
    });
    
    document.getElementById('apply-experiment-btn')?.addEventListener('click', () => {
        applyExperiment();
    });
    
    document.getElementById('reset-experiment-btn')?.addEventListener('click', () => {
        resetExperiment();
    });
    
    document.getElementById('reset-all-btn')?.addEventListener('click', () => {
        resetToNormal();
    });
    
    // Таби
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            switchTab(e.target.dataset.tab);
        });
    });
    
    // Ініціалізуємо tooltips для залоз
    setupGlandTooltips();
    
    // Ініціалізуємо панель поточних змін
    updateCurrentChangesPanel();
    
    // Ініціалізуємо індикатори змін на кнопках залоз
    updateGlandSelectionIndicators();
}

function selectGland(gland) {
    // КРИТИЧНО: спочатку встановлюємо selectedGland в simulationState
    simulationState.selectedGland = gland;
    
    // Оновлюємо UI вибору залоз
    document.querySelectorAll('.gland-select-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.dataset.gland === gland) {
            btn.classList.add('selected');
        }
    });
    
    // Приховуємо крок вибору залози
    document.getElementById('step-select-gland').classList.add('hidden');
    
    // Показуємо крок вибору гормонів
    document.getElementById('step-select-hormones').classList.remove('hidden');
    
    // Показуємо hormone-controls
    const hormoneControls = document.querySelector('.hormone-controls');
    if (hormoneControls) {
        hormoneControls.style.display = 'block';
    }
    
    // КРИТИЧНО: ПРИНЦИП "ПОЛИЦІ" - спочатку приховуємо ВСІ гормони
    // Крок 1: Приховуємо ВСІ hormone-group
    document.querySelectorAll('.hormone-group').forEach(group => {
        group.classList.add('hidden');
        group.style.display = 'none'; // Додаткова гарантія
    });
    
    // Крок 2: Показуємо ТІЛЬКИ гормони обраної залози
    const selectedGroup = document.querySelector(`.hormone-group[data-gland="${gland}"]`);
    if (!selectedGroup) {
        console.error(`Гормони для залози ${gland} не знайдено`);
        return;
    }
    
    // Крок 3: Показуємо тільки обрану групу
    selectedGroup.classList.remove('hidden');
    selectedGroup.style.display = 'block'; // Додаткова гарантія
    
    // Крок 4: Перевіряємо, що інші групи залишилися прихованими
    document.querySelectorAll('.hormone-group').forEach(group => {
        if (group !== selectedGroup) {
            group.classList.add('hidden');
            group.style.display = 'none';
        }
    });
    
    // Відновлюємо збережені значення для гормонів цієї залози
    selectedGroup.querySelectorAll('.hormone-range').forEach(slider => {
        const hormone = slider.closest('.hormone-slider').dataset.hormone;
        const data = hormoneData[hormone];
        
        // Додаткова перевірка: гормон має належати обраній залозі
        if (!data || data.gland !== gland) {
            console.warn(`Гормон ${hormone} не належить залозі ${gland}`);
            return;
        }
        
        const savedValue = simulationState.hormones[hormone] || 100;
        slider.value = savedValue;
        // Оновлюємо відображення
        const valueSpan = slider.parentElement.querySelector('.hormone-value');
        if (valueSpan) valueSpan.textContent = savedValue + '%';
    });
    
    // Підсвічуємо обрану залозу на схемі
    document.querySelectorAll('.gland').forEach(g => {
        g.classList.remove('selected-gland');
        if (g.dataset.gland === gland) {
            g.classList.add('selected-gland');
        }
    });
    
    // Оновлюємо інформацію про залозу з описом
    const glandName = getGlandName(gland);
    const glandColor = glandColors[gland]?.hex || '#667eea';
    const glandDescriptions = {
        pituitary: 'Головна залоза ендокринної системи. Контролює роботу інших ендокринних залоз через тропні гормони.',
        pineal: 'Невелика залоза в центрі мозку. Виробляє мелатонін для регуляції сну та циркадних ритмів.',
        thyroid: 'Розташована на шиї. Виробляє тироїдні гормони (Т3, Т4) для регуляції метаболізму та росту.',
        parathyroid: 'Чотири маленькі залози біля щитоподібної. Регулюють рівень кальцію в крові через паратгормон.',
        adrenal: 'Розташовані над нирками. Виробляють кортизол, альдостерон та катехоламіни для стресової відповіді.',
        thymus: 'Активний переважно у дитячому віці. Відповідає за розвиток Т-лімфоцитів імунної системи.',
        pancreas: 'Містить ендокринні клітини (острівці Лангерганса). Регулює рівень глюкози через інсулін та глюкагон.',
        gonads: simulationState.gender === 'female' ? 
            'Яєчники. Виробляють естроген та прогестерон для репродуктивної функції та вторинних статевих ознак.' :
            'Сім\'яники. Виробляють тестостерон для репродуктивної функції та вторинних статевих ознак.'
    };
    
    const selectedGlandInfo = document.getElementById('selected-gland-info');
    const selectedGlandName = document.getElementById('selected-gland-name');
    const selectedGlandDescription = document.getElementById('selected-gland-description');
    
    if (selectedGlandInfo) {
        selectedGlandInfo.style.borderLeftColor = glandColor;
    }
    if (selectedGlandName) {
        selectedGlandName.innerHTML = `<span style="color: ${glandColor}; font-size: 1.2em;">●</span> <strong>${glandName}</strong>`;
    }
    if (selectedGlandDescription) {
        selectedGlandDescription.textContent = glandDescriptions[gland] || '';
    }
    
    // Оновлюємо панель поточних змін та індикатори
    updateCurrentChangesPanel();
    updateGlandSelectionIndicators();
}

function backToGlandSelection() {
    // Зберігаємо поточні значення гормонів перед поверненням
    const selectedGland = simulationState.selectedGland;
    if (selectedGland) {
        const selectedGroup = document.querySelector(`.hormone-group[data-gland="${selectedGland}"]:not(.hidden)`);
        if (selectedGroup) {
            selectedGroup.querySelectorAll('.hormone-range').forEach(slider => {
                const hormone = slider.closest('.hormone-slider').dataset.hormone;
                const data = hormoneData[hormone];
                
                // КРИТИЧНО: зберігаємо тільки гормони обраної залози
                if (!data || data.gland !== selectedGland) return;
                
                const value = parseInt(slider.value);
                simulationState.hormones[hormone] = value;
                
                // Оновлюємо список модифікованих ТІЛЬКИ для обраної залози
                if (value !== 100) {
                    simulationState.modifiedHormones.add(hormone);
                } else {
                    simulationState.modifiedHormones.delete(hormone);
                }
            });
        }
    }
    
    // Приховуємо ВСІ гормони перед поверненням
    document.querySelectorAll('.hormone-group').forEach(group => {
        group.classList.add('hidden');
        group.style.display = 'none'; // Додаткова гарантія
    });
    
    // Приховуємо hormone-controls
    const hormoneControls = document.querySelector('.hormone-controls');
    if (hormoneControls) {
        hormoneControls.style.display = 'none';
        hormoneControls.classList.add('hidden');
    }
    
    document.getElementById('step-select-gland').classList.remove('hidden');
    document.getElementById('step-select-hormones').classList.add('hidden');
    simulationState.selectedGland = null;
    
    // Прибираємо підсвічування залоз
    document.querySelectorAll('.gland').forEach(g => {
        g.classList.remove('selected-gland');
    });
    
    // Оновлюємо індикатори змін на кнопках залоз
    updateGlandSelectionIndicators();
}

function updateGlandSelectionIndicators() {
    // Оновлюємо індикатори змін на кнопках вибору залоз у Кроці 1
    document.querySelectorAll('.gland-select-btn').forEach(btn => {
        const gland = btn.dataset.gland;
        if (!gland) return;
        
        // Знаходимо всі гормони цієї залози, які були змінені
        const modifiedHormonesForGland = Array.from(simulationState.modifiedHormones).filter(hormone => {
            const data = hormoneData[hormone];
            return data && data.gland === gland;
        });
        
        // Видаляємо старі індикатори
        const oldIndicator = btn.querySelector('.gland-change-indicator');
        if (oldIndicator) {
            oldIndicator.remove();
        }
        
        if (modifiedHormonesForGland.length > 0) {
            // Створюємо індикатор змін
            const indicator = document.createElement('div');
            indicator.className = 'gland-change-indicator';
            indicator.style.cssText = `
                position: absolute;
                top: 5px;
                right: 5px;
                background: #667eea;
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.7em;
                font-weight: bold;
            `;
            indicator.textContent = modifiedHormonesForGland.length;
            indicator.title = `Змінено гормонів: ${modifiedHormonesForGland.length}`;
            
            // Додаємо стиль для позиціонування кнопки
            if (!btn.style.position || btn.style.position === '') {
                btn.style.position = 'relative';
            }
            
            btn.appendChild(indicator);
            
            // Додаємо детальну інформацію про зміни
            const details = modifiedHormonesForGland.map(hormone => {
                const data = hormoneData[hormone];
                const value = simulationState.hormones[hormone] || 100;
                const isHypo = value < data.normalRange.min;
                const isHyper = value > data.normalRange.max;
                const arrow = isHypo ? '↓' : isHyper ? '↑' : '';
                return `${data.name}: ${value}% ${arrow}`;
            }).join('\n');
            
            indicator.title = `Змінено гормонів: ${modifiedHormonesForGland.length}\n${details}`;
        }
    });
}

function updateCurrentChangesPanel() {
    const panel = document.getElementById('current-changes-panel');
    const list = document.getElementById('current-changes-list');
    if (!panel || !list) return;
    
    // Фільтруємо тільки реально змінені гормони (не 100%)
    // Показуємо тільки гормони обраної залози (якщо є обрана)
    const selectedGland = simulationState.selectedGland;
    const modifiedHormones = Array.from(simulationState.modifiedHormones).filter(hormone => {
        const data = hormoneData[hormone];
        if (!data) return false;
        
        // КРИТИЧНО: якщо є обрана залоза, показуємо тільки її гормони
        if (selectedGland && data.gland !== selectedGland) {
            return false;
        }
        
        const value = simulationState.hormones[hormone] || 100;
        return value !== 100;
    });
    
    // Очищаємо modifiedHormones тільки від гормонів, що повернулися до норми
    // НЕ видаляємо гормони інших залоз - вони зберігаються для експерименту
    const hormonesToRemove = [];
    simulationState.modifiedHormones.forEach(hormone => {
        const value = simulationState.hormones[hormone] || 100;
        
        // Видаляємо тільки якщо повернувся до норми
        if (value === 100) {
            hormonesToRemove.push(hormone);
        }
    });
    hormonesToRemove.forEach(h => simulationState.modifiedHormones.delete(h));
    
    if (modifiedHormones.length === 0) {
        panel.style.display = 'none';
        return;
    }
    
    panel.style.display = 'block';
    
    let html = '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px;">';
    
    modifiedHormones.forEach(hormone => {
        const data = hormoneData[hormone];
        if (!data) return;
        
        const value = simulationState.hormones[hormone] || 100;
        const glandColor = glandColors[data.gland]?.hex || '#667eea';
        const isHypo = value < data.normalRange.min;
        const isHyper = value > data.normalRange.max;
        
        html += `<div style="background: white; padding: 10px; border-radius: 5px; border-left: 3px solid ${glandColor};">`;
        html += `<div style="font-weight: bold; color: ${glandColor}; margin-bottom: 5px;">${data.name}</div>`;
        html += `<div style="font-size: 0.85em; color: #666;">Залоза: ${getGlandName(data.gland)}</div>`;
        html += `<div style="font-size: 0.9em; margin-top: 5px;">`;
        html += `Рівень: <strong style="color: ${isHypo ? '#dc3545' : isHyper ? '#ffc107' : '#28a745'}">${value}%</strong>`;
        if (isHypo) html += ` <span style="color: #dc3545;">(гіпо)</span>`;
        if (isHyper) html += ` <span style="color: #ffc107;">(гіпер)</span>`;
        html += `</div>`;
        html += `</div>`;
    });
    
    html += '</div>';
    list.innerHTML = html;
}

function applyExperiment() {
    // КРОК 1: Зберігаємо значення поточної залози (якщо є обрана)
    const selectedGland = simulationState.selectedGland;
    
    if (selectedGland) {
        // Зберігаємо значення поточної залози перед застосуванням
        const selectedGroup = document.querySelector(`.hormone-group[data-gland="${selectedGland}"]:not(.hidden)`);
        if (selectedGroup) {
            selectedGroup.querySelectorAll('.hormone-range').forEach(slider => {
                const hormone = slider.closest('.hormone-slider').dataset.hormone;
                const data = hormoneData[hormone];
                
                // Додаткова перевірка: гормон має належати обраній залозі
                if (!data || data.gland !== selectedGland) return;
                
                const value = parseInt(slider.value);
                
                // Зберігаємо значення в пам'яті
                simulationState.hormones[hormone] = value;
                
                // Якщо значення змінено від норми, додаємо до модифікованих
                if (value !== 100) {
                    simulationState.modifiedHormones.add(hormone);
                } else {
                    // Якщо повернуто до норми, видаляємо
                    simulationState.modifiedHormones.delete(hormone);
                }
            });
        }
    }
    
    // КРОК 2: Перевіряємо, чи є змінені гормони (з УСІХ залоз)
    // Фільтруємо тільки реально змінені (не 100%)
    const actualModifiedHormones = Array.from(simulationState.modifiedHormones).filter(hormone => {
        const value = simulationState.hormones[hormone] || 100;
        return value !== 100;
    });
    
    if (actualModifiedHormones.length === 0) {
        showNotification('Будь ласка, змініть рівень хоча б одного гормону перед застосуванням експерименту.', 'info');
        return;
    }
    
    // КРОК 3: Визначаємо стан кожного зміненого гормону
    // (норма / гіпофункція / гіперфункція)
    actualModifiedHormones.forEach(hormone => {
        const value = simulationState.hormones[hormone];
        const data = hormoneData[hormone];
        if (!data) return;
        
        // Стан визначається автоматично в calculateSymptoms() та updateAnalysis()
        // Тут просто перевіряємо, що значення збережено
    });
    
    // КРОК 4: Оновлюємо панель поточних змін перед застосуванням
    updateCurrentChangesPanel();
    
    // КРОК 5: Запускаємо аналіз наслідків
    simulationState.experimentApplied = true;
    updateSimulation();
    
    // КРОК 6: Показуємо результати в лабораторії
    const experimentResults = document.getElementById('experiment-results');
    if (experimentResults) {
        experimentResults.classList.remove('hidden');
        // Прокручуємо до результатів
        setTimeout(() => {
            experimentResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
    
    showNotification('Експеримент застосовано! Перегляньте результати нижче.', 'success');
}

function resetExperiment() {
    // Повертаємо тільки модифіковані гормони до норми
    const modifiedHormonesCopy = Array.from(simulationState.modifiedHormones);
    
    modifiedHormonesCopy.forEach(hormone => {
        simulationState.hormones[hormone] = 100;
        // Оновлюємо UI тільки якщо гормон належить обраній залозі
        const data = hormoneData[hormone];
        if (data && simulationState.selectedGland === data.gland) {
            updateHormoneValue(hormone, 100);
        }
    });
    
    simulationState.modifiedHormones.clear();
    simulationState.experimentApplied = false;
    
    // Оновлюємо панель поточних змін
    updateCurrentChangesPanel();
    
    updateSimulation();
    
    showNotification('Результати експерименту скинуто.', 'info');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function setupEventListeners() {
    // Hover замість click для залоз на схемі (без зміни позиції)
    document.querySelectorAll('.gland').forEach(gland => {
        // Прибираємо обробник click, залишаємо тільки hover через tooltip
        // Tooltip вже налаштований в setupGlandTooltips()
    });
}

function setupGlandTooltips() {
    const glandInfo = {
        pituitary: {
            name: 'Гіпофіз',
            description: 'Головна залоза ендокринної системи. Контролює роботу інших ендокринних залоз через тропні гормони.',
            color: '#9b59b6'
        },
        pineal: {
            name: 'Епіфіз',
            description: 'Невелика залоза в центрі мозку. Виробляє мелатонін для регуляції сну та циркадних ритмів.',
            color: '#7b68ee'
        },
        thyroid: {
            name: 'Щитоподібна залоза',
            description: 'Розташована на шиї. Виробляє тироїдні гормони (Т3, Т4) для регуляції метаболізму та росту.',
            color: '#00bcd4'
        },
        parathyroid: {
            name: 'Паращитоподібні залози',
            description: 'Чотири маленькі залози біля щитоподібної. Регулюють рівень кальцію в крові через паратгормон.',
            color: '#4fc3f7'
        },
        adrenal: {
            name: 'Наднирники',
            description: 'Розташовані над нирками. Виробляють кортизол, альдостерон та катехоламіни для стресової відповіді.',
            color: '#ff9800'
        },
        thymus: {
            name: 'Тимус',
            description: 'Активний переважно у дитячому віці. Відповідає за розвиток Т-лімфоцитів імунної системи.',
            color: '#4caf50'
        },
        pancreas: {
            name: 'Підшлункова залоза',
            description: 'Містить ендокринні клітини (острівці Лангерганса). Регулює рівень глюкози через інсулін та глюкагон.',
            color: '#ffeb3b'
        },
        gonads: {
            name: 'Статеві залози',
            description: 'Яєчники (жінки) або сім\'яники (чоловіки). Виробляють статеві гормони для репродуктивної функції.',
            color: '#e91e63'
        }
    };
    
    document.querySelectorAll('.gland').forEach(gland => {
        const glandKey = gland.dataset.gland;
        const info = glandInfo[glandKey];
        if (!info) return;
        
        let tooltip = null;
        let hideTimeout = null;
        
        const showTooltip = (e) => {
            if (hideTimeout) {
                clearTimeout(hideTimeout);
                hideTimeout = null;
            }
            
            if (tooltip) {
                tooltip.remove();
            }
            
            const svg = document.getElementById('body-svg');
            if (!svg) return;
            
            // Отримуємо координати залози через getBoundingClientRect (більш надійно)
            const glandRect = gland.getBoundingClientRect();
            const svgRect = svg.getBoundingClientRect();
            
            tooltip = document.createElement('div');
            tooltip.className = 'gland-tooltip';
            tooltip.style.cssText = `
                position: fixed;
                background: rgba(0, 0, 0, 0.95);
                color: white;
                padding: 12px 16px;
                border-radius: 8px;
                font-size: 0.9em;
                pointer-events: none;
                z-index: 10000;
                max-width: 280px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                border-left: 4px solid ${info.color};
            `;
            tooltip.innerHTML = `
                <strong style="color: ${info.color}; font-size: 1.1em;">${info.name}</strong><br>
                <span style="color: #e0e0e0;">${info.description}</span>
            `;
            
            document.body.appendChild(tooltip);
            
            // Позиціонуємо tooltip відносно залози
            const tooltipRect = tooltip.getBoundingClientRect();
            const glandCenterX = glandRect.left + glandRect.width / 2;
            const glandCenterY = glandRect.top + glandRect.height / 2;
            
            let left = glandCenterX - (tooltipRect.width / 2);
            let top = glandCenterY - tooltipRect.height - 15;
            
            // Перевіряємо, чи не виходить за межі екрану
            if (left < 10) left = 10;
            if (left + tooltipRect.width > window.innerWidth - 10) {
                left = window.innerWidth - tooltipRect.width - 10;
            }
            if (top < 10) {
                top = glandCenterY + 30; // Показуємо знизу
            }
            
            tooltip.style.left = left + 'px';
            tooltip.style.top = top + 'px';
        };
        
        const hideTooltip = () => {
            if (tooltip) {
                tooltip.remove();
                tooltip = null;
            }
        };
        
        gland.addEventListener('mouseenter', showTooltip);
        gland.addEventListener('mouseleave', () => {
            hideTimeout = setTimeout(hideTooltip, 100);
        });
        gland.addEventListener('mousemove', (e) => {
            if (tooltip) {
                showTooltip(e);
            }
        });
    });
}

function updateHormoneValue(hormone, value) {
    // КРИТИЧНО: перевіряємо, чи гормон належить обраній залозі
    const data = hormoneData[hormone];
    if (!data) return;
    
    const selectedGland = simulationState.selectedGland;
    if (selectedGland && data.gland !== selectedGland) {
        // Якщо гормон не належить обраній залозі - не оновлюємо UI
        return;
    }
    
    const slider = document.querySelector(`[data-hormone="${hormone}"] .hormone-range`);
    const valueSpan = document.querySelector(`[data-hormone="${hormone}"] .hormone-value`);
    
    // Перевіряємо, чи гормон-група видима
    if (slider) {
        const hormoneGroup = slider.closest('.hormone-group');
        if (hormoneGroup && hormoneGroup.classList.contains('hidden')) {
            return; // Приховані гормони не оновлюються
        }
        slider.value = value;
    }
    if (valueSpan) valueSpan.textContent = value + '%';
}

function updateSimulation() {
    calculateFeedbackLoops();
    calculateSymptoms();
    updateVisualization();
    updateResults();
    // updateAnalysis більше не викликається - аналіз показується в updateResults
}

function calculateFeedbackLoops() {
    simulationState.feedbackChains = [];
    
    // Розраховуємо зворотні зв'язки ТІЛЬКИ для модифікованих гормонів
    const modifiedHormones = Array.from(simulationState.modifiedHormones);
    
    modifiedHormones.forEach(hormone => {
        const data = hormoneData[hormone];
        const currentValue = simulationState.hormones[hormone];
        
        if (!data) return;
        
        // Якщо модифікований гормон має зворотний зв'язок
        if (data.feedbackType === 'negative' && data.targetHormone) {
            const expectedTarget = calculateExpectedTarget(hormone, currentValue);
            const targetValue = simulationState.hormones[data.targetHormone] || 100;
            
            simulationState.feedbackChains.push({
                source: hormone,
                target: data.targetHormone,
                type: 'negative',
                sourceValue: currentValue,
                targetValue: targetValue,
                expectedTarget: expectedTarget,
                deviation: targetValue - expectedTarget
            });
        }
        
        // Також перевіряємо, чи є інші гормони, що впливають на модифікований
        Object.keys(hormoneData).forEach(otherHormone => {
            const otherData = hormoneData[otherHormone];
            if (otherData && otherData.targetHormone === hormone && otherData.feedbackType === 'negative') {
                const otherValue = simulationState.hormones[otherHormone] || 100;
                const expectedTarget = calculateExpectedTarget(otherHormone, otherValue);
                
                simulationState.feedbackChains.push({
                    source: otherHormone,
                    target: hormone,
                    type: 'negative',
                    sourceValue: otherValue,
                    targetValue: currentValue,
                    expectedTarget: expectedTarget,
                    deviation: currentValue - expectedTarget
                });
            }
        });
    });
}

function calculateExpectedTarget(sourceHormone, sourceValue) {
    // При негативному зворотному зв'язку: якщо джерело збільшується, ціль зменшується
    const data = hormoneData[sourceHormone];
    if (!data || !data.targetHormone) return 100;
    
    // Проста модель: якщо джерело на 150%, ціль має бути на ~50%
    const ratio = sourceValue / 100;
    const expected = 200 - ratio * 100;
    return Math.max(0, Math.min(200, expected));
}

function calculateSymptoms() {
    simulationState.symptoms = [];
    
    // Розраховуємо симптоми ТІЛЬКИ для модифікованих гормонів
    const modifiedHormones = Array.from(simulationState.modifiedHormones);
    
    modifiedHormones.forEach(hormone => {
        const value = simulationState.hormones[hormone];
        const data = hormoneData[hormone];
        
        if (!data || !data.symptoms) return;
        
        if (value < data.normalRange.min) {
            // Гіпофункція
            const symptoms = data.symptoms.hypo || [];
            symptoms.forEach(symptom => {
                const severity = value < 50 ? 'severe' : value < 70 ? 'moderate' : 'mild';
                
                // Підтримка як старої (рядок), так і нової (об'єкт) структури
                if (typeof symptom === 'string') {
                    simulationState.symptoms.push({
                        hormone: hormone,
                        symptom: symptom,
                        cause: 'Порушення функції ' + data.name,
                        system: 'ендокринна',
                        severity: severity,
                        type: 'hypo'
                    });
                } else {
                    simulationState.symptoms.push({
                        hormone: hormone,
                        symptom: symptom.name,
                        cause: symptom.cause,
                        system: symptom.system,
                        severity: severity,
                        type: 'hypo',
                        originalSeverity: symptom.severity
                    });
                }
            });
        } else if (value > data.normalRange.max) {
            // Гіперфункція
            const symptoms = data.symptoms.hyper || [];
            symptoms.forEach(symptom => {
                const severity = value > 150 ? 'severe' : value > 130 ? 'moderate' : 'mild';
                
                // Підтримка як старої (рядок), так і нової (об'єкт) структури
                if (typeof symptom === 'string') {
                    simulationState.symptoms.push({
                        hormone: hormone,
                        symptom: symptom,
                        cause: 'Підвищення рівня ' + data.name,
                        system: 'ендокринна',
                        severity: severity,
                        type: 'hyper'
                    });
                } else {
                    simulationState.symptoms.push({
                        hormone: hormone,
                        symptom: symptom.name,
                        cause: symptom.cause,
                        system: symptom.system,
                        severity: severity,
                        type: 'hyper',
                        originalSeverity: symptom.severity
                    });
                }
            });
        }
    });
}

function updateVisualization() {
    const svg = document.getElementById('body-svg');
    if (!svg) return; // SVG може бути не завантажений
    
    // Оновлюємо стан залоз на схемі з кольорами
    // Групуємо гормони за залозами, щоб оновити всі елементи залози
    const glandsProcessed = new Set();
    
    Object.keys(hormoneData).forEach(hormone => {
        const data = hormoneData[hormone];
        
        // Перевіряємо, чи вже обробили цю залозу
        if (glandsProcessed.has(data.gland)) return;
        glandsProcessed.add(data.gland);
        
        // Знаходимо всі елементи залози (може бути кілька для паращитоподібних, наднирників)
        const glandElements = document.querySelectorAll(`[data-gland="${data.gland}"]`);
        
        if (glandElements.length === 0) return;
        
        // Визначаємо стан залози на основі найбільшого відхилення її гормонів
        let hasHypo = false;
        let hasHyper = false;
        
        Object.keys(hormoneData).forEach(h => {
            if (hormoneData[h].gland === data.gland) {
                const v = simulationState.hormones[h] || 100;
                const hrData = hormoneData[h];
                if (v < hrData.normalRange.min) {
                    hasHypo = true;
                } else if (v > hrData.normalRange.max) {
                    hasHyper = true;
                }
            }
        });
        
        const glandColor = glandColors[data.gland];
        if (!glandColor) return;
        
        glandElements.forEach(glandElement => {
            glandElement.classList.remove('hypo', 'hyper', 'active');
            
            let fillColor = glandColor.hex;
            if (hasHypo) {
                glandElement.classList.add('hypo');
                fillColor = darkenColor(glandColor.hex, 0.3);
            } else if (hasHyper) {
                glandElement.classList.add('hyper');
                fillColor = lightenColor(glandColor.hex, 0.2);
            }
            
            glandElement.setAttribute('fill', fillColor);
        });
    });
    
    // Анімація руху гормонів
    animateHormoneFlow();
}

function animateHormoneFlow() {
    // Створюємо візуалізацію руху гормонів між залозами
    const svg = document.getElementById('body-svg');
    if (!svg) return; // SVG може бути не завантажений
    
    const existingParticles = svg.querySelectorAll('.hormone-particle');
    existingParticles.forEach(p => p.remove());
    
    simulationState.feedbackChains.forEach(chain => {
        if (Math.abs(chain.deviation) > 10) {
            const sourceGland = document.getElementById(`gland-${hormoneData[chain.source].gland}`);
            const targetGland = document.getElementById(`gland-${hormoneData[chain.target].gland}`);
            
            if (sourceGland && targetGland) {
                const sourceRect = sourceGland.getBoundingClientRect();
                const svgRect = svg.getBoundingClientRect();
                const sourceX = sourceGland.getAttribute('cx') || sourceRect.left - svgRect.left;
                const sourceY = sourceGland.getAttribute('cy') || sourceRect.top - svgRect.top;
                const targetX = targetGland.getAttribute('cx') || targetGland.getBoundingClientRect().left - svgRect.left;
                const targetY = targetGland.getAttribute('cy') || targetGland.getBoundingClientRect().top - svgRect.top;
                
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('class', 'hormone-particle');
                circle.setAttribute('cx', sourceX);
                circle.setAttribute('cy', sourceY);
                circle.setAttribute('r', '4');
                
                // Використовуємо колір залози-джерела
                const sourceGlandColor = glandColors[hormoneData[chain.source].gland]?.hex || '#667eea';
                circle.setAttribute('fill', sourceGlandColor);
                
                svg.appendChild(circle);
                
                // Анімація руху
                animateParticle(circle, sourceX, sourceY, targetX, targetY);
            }
        }
    });
}

function animateParticle(element, startX, startY, endX, endY) {
    let progress = 0;
    const duration = 2000;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        progress = Math.min(elapsed / duration, 1);
        
        const x = startX + (endX - startX) * progress;
        const y = startY + (endY - startY) * progress;
        
        element.setAttribute('cx', x);
        element.setAttribute('cy', y);
        element.setAttribute('opacity', 1 - progress);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.remove();
        }
    }
    
    animate();
}

function updateResults() {
    // Перевіряємо, чи є експеримент (результати показуються в лабораторії)
    const experimentResults = document.getElementById('experiment-results');
    
    if (!simulationState.experimentApplied || simulationState.modifiedHormones.size === 0) {
        if (experimentResults) experimentResults.classList.add('hidden');
        return;
    }
    
    if (experimentResults) experimentResults.classList.remove('hidden');
    
    // Оновлюємо симптоми
    const symptomsDisplay = document.getElementById('symptoms-display');
    if (!symptomsDisplay) return;
    
    symptomsDisplay.innerHTML = '';
    
    if (simulationState.symptoms.length === 0) {
        symptomsDisplay.innerHTML = '<p style="color: #28a745;">✅ Всі гормони в межах норми. Симптомів не виявлено.</p>';
    } else {
        const groupedSymptoms = {};
        simulationState.symptoms.forEach(s => {
            if (!groupedSymptoms[s.hormone]) {
                groupedSymptoms[s.hormone] = [];
            }
            groupedSymptoms[s.hormone].push(s);
        });
        
        Object.keys(groupedSymptoms).forEach(hormone => {
            const data = hormoneData[hormone];
            const glandColor = glandColors[data.gland]?.hex || '#667eea';
            
            const div = document.createElement('div');
            div.className = 'symptom-group';
            div.style.borderLeft = `4px solid ${glandColor}`;
            div.style.paddingLeft = '15px';
            div.style.marginBottom = '15px';
            
            div.innerHTML = `<strong style="color: ${glandColor};">${data.name} (${data.gland === 'pituitary' ? 'Гіпофіз' : 
                data.gland === 'thyroid' ? 'Щитоподібна' :
                data.gland === 'adrenal' ? 'Наднирники' :
                data.gland === 'pancreas' ? 'Підшлункова' :
                data.gland === 'gonads' ? 'Статеві' :
                data.gland === 'pineal' ? 'Епіфіз' :
                data.gland === 'parathyroid' ? 'Паращитоподібні' : 'Тимус'}):</strong>`;
            
            groupedSymptoms[hormone].forEach(s => {
                const item = document.createElement('div');
                item.className = `symptom-item ${s.severity}`;
                
                let html = `<span class="status-indicator ${s.severity}"></span><strong>${s.symptom}</strong>`;
                
                // Додаємо детальну інформацію, якщо вона є
                if (s.cause && s.cause !== 'Порушення функції ' + data.name && s.cause !== 'Підвищення рівня ' + data.name) {
                    html += `<div class="symptom-detail">
                        <div class="symptom-cause">${s.cause}</div>
                        ${s.system ? `<div>Системи: ${s.system.split(', ').map(sys => `<span class="symptom-system">${sys}</span>`).join('')}</div>` : ''}
                        ${s.originalSeverity ? `<div><small>Типова важливість: ${s.originalSeverity}</small></div>` : ''}
                    </div>`;
                }
                
                item.innerHTML = html;
                div.appendChild(item);
            });
            
            symptomsDisplay.appendChild(div);
        });
        
    }
    
    // Додаємо навчальний медичний висновок та рекомендації
    updateAnalysis();
}

function addMedicalRecommendations(container) {
    // Показуємо рекомендації тільки для порушених гормонів
    const modifiedHormones = Array.from(simulationState.modifiedHormones);
    if (modifiedHormones.length === 0) return;
    
    const recommendations = [];
    
    modifiedHormones.forEach(hormone => {
        const data = hormoneData[hormone];
        const value = simulationState.hormones[hormone];
        const isHypo = value < data.normalRange.min;
        const isHyper = value > data.normalRange.max;
        
        if (!isHypo && !isHyper) return;
        
        // Визначаємо тяжкість порушення
        const deviation = isHypo ? (data.normalRange.min - value) : (value - data.normalRange.max);
        const severity = deviation < 20 ? 'mild' : deviation < 40 ? 'moderate' : 'severe';
        
        recommendations.push({
            hormone: hormone,
            data: data,
            value: value,
            severity: severity,
            isHypo: isHypo,
            isHyper: isHyper
        });
    });
    
    if (recommendations.length === 0) return;
    
    const recDiv = document.createElement('div');
    recDiv.className = 'medical-recommendation';
    recDiv.style.marginTop = '20px';
    
    let html = '<h5>📋 Освітні медичні рекомендації</h5>';
    html += '<p><strong>Увага:</strong> Ця інформація призначена виключно для освітніх цілей. Не є медичною консультацією.</p>';
    
    recommendations.forEach(rec => {
        const data = rec.data;
        const glandColor = glandColors[data.gland]?.hex || '#667eea';
        
        html += `<div style="margin: 20px 0; padding: 15px; background: white; border-radius: 8px; border-left: 4px solid ${glandColor};">`;
        html += `<h6 style="color: ${glandColor}; margin-bottom: 10px;">${data.name} (${rec.value}%)</h6>`;
        
        // Диференційовані рекомендації залежно від тяжкості
        if (rec.severity === 'mild') {
            html += `<div style="background: #d4edda; padding: 15px; border-radius: 5px; border-left: 4px solid #28a745;">`;
            html += `<strong style="color: #155724;">Незначні порушення - профілактичні рекомендації:</strong>`;
            html += `<ul style="margin-top: 10px;">`;
            html += `<li><strong>Харчування:</strong> Збалансований раціон з достатньою кількістю вітамінів та мінералів</li>`;
            html += `<li><strong>Режим сну:</strong> Регулярний сон 7-9 годин на добу для підтримки циркадних ритмів</li>`;
            html += `<li><strong>Фізична активність:</strong> Помірна регулярна активність для підтримки метаболізму</li>`;
            html += `<li><strong>Зменшення стресу:</strong> Техніки релаксації, медитація, достатній відпочинок</li>`;
            html += `<li><strong>Спостереження:</strong> Відстежуйте своє самопочуття, при погіршенні зверніться до лікаря</li>`;
            html += `</ul></div>`;
        } else if (rec.severity === 'moderate') {
            html += `<div style="background: #fff3cd; padding: 15px; border-radius: 5px; border-left: 4px solid #ffc107;">`;
            html += `<strong style="color: #856404;">Виражені порушення - необхідна консультація:</strong>`;
            html += `<ul style="margin-top: 10px;">`;
            if (data.medicalInfo) {
                html += `<li><strong>Спеціаліст:</strong> ${data.medicalInfo.specialist}</li>`;
                html += `<li><strong>Аналізи:</strong> ${data.medicalInfo.tests.join(', ')}</li>`;
                html += `<li><strong>Фізіологічні показники для контролю:</strong> ${data.medicalInfo.physiologicalIndicators.join(', ')}</li>`;
            }
            html += `<li><strong>Додатково:</strong> Дотримуйтесь рекомендацій з харчування та режиму, але обов'язково проконсультуйтесь з лікарем</li>`;
            html += `</ul></div>`;
        } else {
            html += `<div style="background: #f8d7da; padding: 15px; border-radius: 5px; border-left: 4px solid #dc3545;">`;
            html += `<strong style="color: #721c24;">Тяжкі порушення - необхідна негайна консультація:</strong>`;
            html += `<ul style="margin-top: 10px;">`;
            if (data.medicalInfo) {
                html += `<li><strong>Спеціаліст:</strong> ${data.medicalInfo.specialist} (негайно)</li>`;
                html += `<li><strong>Обов'язкові аналізи:</strong> ${data.medicalInfo.tests.join(', ')}</li>`;
                html += `<li><strong>Системи для моніторингу:</strong> ${data.medicalInfo.physiologicalIndicators.join(', ')}</li>`;
            }
            html += `<li><strong>⚠️ Важливо:</strong> Тяжкі порушення гормонального балансу потребують медичного нагляду. 
                     Не ігноруйте симптоми та зверніться до лікаря.</li>`;
            if (data.medicalInfo && data.medicalInfo.warning) {
                html += `<li style="color: #dc3545;"><strong>Застереження:</strong> ${data.medicalInfo.warning}</li>`;
            }
            html += `</ul></div>`;
        }
        
        html += `</div>`;
    });
    
    recDiv.innerHTML = html;
    container.appendChild(recDiv);
}

function updateAnalysis() {
    const feedbackAnalysis = document.getElementById('feedback-analysis');
    if (!feedbackAnalysis) return;
    
    feedbackAnalysis.innerHTML = '';
    
    // Показуємо тільки порушені гормони (ті, що були змінені в експерименті)
    const modifiedHormones = Array.from(simulationState.modifiedHormones);
    
    if (modifiedHormones.length === 0) {
        feedbackAnalysis.innerHTML = '<p style="color: #28a745;">✅ Всі гормони в межах норми.</p>';
        return;
    }
    
    // Для кожного порушеного гормону створюємо детальний навчальний медичний висновок
    modifiedHormones.forEach(hormone => {
        const data = hormoneData[hormone];
        if (!data) return;
        
        const value = simulationState.hormones[hormone];
        const glandColor = glandColors[data.gland]?.hex || '#667eea';
        const isHypo = value < data.normalRange.min;
        const isHyper = value > data.normalRange.max;
        
        if (!isHypo && !isHyper) return; // Пропускаємо, якщо в нормі
        
        const div = document.createElement('div');
        div.className = 'info-card';
        div.style.borderLeft = `5px solid ${glandColor}`;
        div.style.marginBottom = '25px';
        
        let html = `
            <h3 style="color: ${glandColor}; margin-bottom: 15px;">
                📋 ${data.fullName || data.name}
            </h3>
            
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <div class="hormone-property"><strong>Ендокринна залоза:</strong> ${getGlandName(data.gland)}</div>
                <div class="hormone-property"><strong>Поточний рівень:</strong> ${value}% 
                    ${isHypo ? '<span style="color: #dc3545;">(гіпофункція)</span>' : 
                      isHyper ? '<span style="color: #ffc107;">(гіперфункція)</span>' : '(норма)'}</div>
                ${data.type ? `<div class="hormone-property"><strong>Тип гормону:</strong> ${data.type}</div>` : ''}
                ${data.mechanism ? `<div class="hormone-property"><strong>Механізм дії:</strong> ${data.mechanism}</div>` : ''}
                ${data.targetOrgans && data.targetOrgans.length > 0 ? 
                    `<div class="hormone-property"><strong>Органи-мішені:</strong> ${data.targetOrgans.join(', ')}</div>` : ''}
            </div>
            
            <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 20px 0;">
                <h4 style="color: #856404; margin-bottom: 15px;">🔬 Навчальний медичний висновок</h4>
        `;
        
        // ЧОМУ виникли зміни
        html += `<p><strong>1. ЧОМУ виникли ці зміни:</strong></p>`;
        html += `<p style="margin-left: 20px;">`;
        if (isHypo) {
            html += `Рівень ${data.name} знижено до ${value}% від норми. `;
            html += `Це означає недостатню продукцію гормону залозою ${getGlandName(data.gland)}. `;
            html += `Гормон ${data.name} - це ${data.type || 'хімічна речовина'}, яка виробляється та виділяється в кров. `;
            html += `При зниженні рівня організм не отримує достатньо цієї речовини для нормальної роботи.`;
        } else {
            html += `Рівень ${data.name} підвищено до ${value}% від норми. `;
            html += `Це означає надмірну продукцію гормону залозою ${getGlandName(data.gland)}. `;
            html += `Гормон ${data.name} - це ${data.type || 'хімічна речовина'}, яка виробляється та виділяється в кров. `;
            html += `При підвищенні рівня організм отримує надмірну кількість цієї речовини.`;
        }
        html += `</p>`;
        
        // НА ЯКІ органи та системи це вплинуло
        html += `<p style="margin-top: 15px;"><strong>2. НА ЯКІ органи та системи це вплинуло:</strong></p>`;
        html += `<p style="margin-left: 20px;">`;
        if (data.targetOrgans && data.targetOrgans.length > 0) {
            html += `Гормон ${data.name} діє через ${data.mechanism || 'рецептори'} на такі органи-мішені: `;
            html += `${data.targetOrgans.join(', ')}. `;
        }
        if (data.cellularEffects && data.cellularEffects.length > 0) {
            html += `На клітинному рівні це призводить до: ${data.cellularEffects.join(', ')}. `;
        }
        
        const affectedSystems = [...new Set(simulationState.symptoms
            .filter(s => s.hormone === hormone)
            .map(s => s.system)
            .join(', ')
            .split(', ')
            .filter(s => s.trim()))];
        
        if (affectedSystems.length > 0) {
            html += `Системи організму, які страждають: ${affectedSystems.join(', ')}.`;
        }
        html += `</p>`;
        
        // ДО ЧОГО це вже призвело
        html += `<p style="margin-top: 15px;"><strong>3. ДО ЧОГО це вже призвело:</strong></p>`;
        html += `<ul style="margin-left: 40px;">`;
        const relevantSymptoms = simulationState.symptoms.filter(s => s.hormone === hormone);
        relevantSymptoms.forEach(s => {
            html += `<li><strong>${s.symptom}</strong> - ${s.cause || 'Порушення функції через зміну рівня гормону'}</li>`;
        });
        html += `</ul>`;
        
        // ЩО БУДЕ ДАЛІ
        html += `<p style="margin-top: 15px;"><strong>4. ЩО БУДЕ ДАЛІ, якщо ігнорувати порушення:</strong></p>`;
        html += `<p style="margin-left: 20px;">`;
        if (isHypo) {
            html += `Якщо гіпофункція ${data.name} триватиме, системні наслідки будуть прогресувати. `;
            html += `Органи-мішені не отримуватимуть достатньо сигналу від гормону, що призведе до `;
            html += `хронічних порушень функцій цих органів та систем. `;
            html += `Можливі незворотні зміни в тканинах та органах.`;
        } else {
            html += `Якщо гіперфункція ${data.name} триватиме, надмірна стимуляція органів-мішеней `;
            html += `призведе до їх перевантаження та виснаження. `;
            html += `Хронічна гіперфункція може спричинити структурні зміни в органах, `;
            html += `порушення метаболізму та системні ускладнення.`;
        }
        html += `</p>`;
        
        html += `</div>`;
        
        div.innerHTML = html;
        feedbackAnalysis.appendChild(div);
    });
    
    // Додаємо медичні рекомендації
    const medicalRecContainer = document.getElementById('medical-recommendations');
    if (medicalRecContainer) {
        medicalRecContainer.innerHTML = '';
        addMedicalRecommendations(medicalRecContainer);
    }
}

function highlightGland(glandName) {
    // Функція залишена для сумісності, але не використовується
    // Hover ефекти обробляються через CSS та tooltips
}

function getGlandName(glandKey) {
    const names = {
        pituitary: 'Гіпофіз',
        pineal: 'Епіфіз',
        thyroid: 'Щитоподібна залоза',
        parathyroid: 'Паращитоподібні залози',
        adrenal: 'Наднирники',
        pancreas: 'Підшлункова залоза',
        thymus: 'Тимус',
        gonads: simulationState.gender === 'female' ? 'Яєчники' : 'Сім\'яники'
    };
    return names[glandKey] || glandKey;
}

function showGlandInfo(glandName) {
    // Показуємо інформацію про залозу
    const glandColor = glandColors[glandName]?.hex || '#667eea';
    const hormones = Object.keys(hormoneData).filter(h => hormoneData[h].gland === glandName);
    
    if (hormones.length > 0) {
        let info = `Залоза: ${getGlandName(glandName)}\n`;
        info += `Колір: ${glandColors[glandName]?.name || 'не вказано'}\n\n`;
        info += `Гормони:\n`;
        hormones.forEach(h => {
            const data = hormoneData[h];
            const value = simulationState.hormones[h] || 100;
            info += `- ${data.name}: ${value}%\n`;
        });
        
        // Можна додати модальне вікно або tooltip
        console.log('Інформація про залозу:', info);
    }
}

function updateGonadsLabel() {
    const label = document.getElementById('gonads-label');
    if (label) {
        label.textContent = simulationState.gender === 'female' ? 'Яєчники' : 'Сім\'яники';
    }
}

function resetToNormal() {
    Object.keys(simulationState.hormones).forEach(hormone => {
        simulationState.hormones[hormone] = 100;
        updateHormoneValue(hormone, 100);
    });
    
    // Скидаємо всі повзунки
    document.querySelectorAll('.hormone-range').forEach(slider => {
        slider.value = 100;
        const hormone = slider.closest('.hormone-slider').dataset.hormone;
        updateHormoneValue(hormone, 100);
    });
    
    simulationState.modifiedHormones.clear();
    simulationState.experimentApplied = false;
    
    // Оновлюємо панель поточних змін
    updateCurrentChangesPanel();
    
    backToGlandSelection();
    updateSimulation();
    showNotification('Всі значення скинуто до норми.', 'info');
}

function switchTab(tabName) {
    // Приховуємо всі таби
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Прибираємо активний стан з кнопок
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Показуємо вибраний таб
    const tab = document.getElementById(tabName);
    if (tab) {
        tab.classList.add('active');
    }
    
    // Активуємо кнопку
    const btn = document.querySelector(`[data-tab="${tabName}"]`);
    if (btn) {
        btn.classList.add('active');
    }
    
    // Оновлюємо візуалізацію для лабораторії (SVG там)
    if (tabName === 'experiment') {
        setTimeout(() => {
            updateVisualization();
            setupGlandTooltips(); // Переініціалізуємо tooltips для нового SVG
        }, 100);
    }
}

// Допоміжні функції для роботи з кольорами
function darkenColor(color, amount) {
    const num = parseInt(color.replace("#", ""), 16);
    const r = Math.max(0, ((num >> 16) & 0xFF) - Math.floor(255 * amount));
    const g = Math.max(0, ((num >> 8) & 0xFF) - Math.floor(255 * amount));
    const b = Math.max(0, (num & 0xFF) - Math.floor(255 * amount));
    return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function lightenColor(color, amount) {
    const num = parseInt(color.replace("#", ""), 16);
    const r = Math.min(255, ((num >> 16) & 0xFF) + Math.floor(255 * amount));
    const g = Math.min(255, ((num >> 8) & 0xFF) + Math.floor(255 * amount));
    const b = Math.min(255, (num & 0xFF) + Math.floor(255 * amount));
    return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

// Ініціалізація при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
    // Додаємо інтерактивні підказки до гормонів
    addTooltips();
    
    // Ініціалізуємо завдання
    initializeTasks();
});

function addTooltips() {
    document.querySelectorAll('.hormone-slider').forEach(slider => {
        const hormone = slider.dataset.hormone;
        const data = hormoneData[hormone];
        if (data) {
            const label = slider.querySelector('label');
            if (label && data.type) {
                label.classList.add('tooltip');
                label.setAttribute('data-tooltip', 
                    `Тип: ${data.type}\nМеханізм: ${data.mechanism || 'не вказано'}\nОргани-мішені: ${(data.targetOrgans || []).join(', ') || 'не вказано'}`
                );
            }
        }
    });
}

// ============================================
// КЛІНІЧНІ ЗАВДАННЯ
// ============================================

// Структура клінічних кейсів
const clinicalTasks = [
    {
        id: 1,
        title: 'Кейс 1: Втома та збільшення ваги',
        patient: {
            age: 35,
            gender: 'female',
            complaint: 'Доброго дня! Останні місяці я відчуваю постійну втому, навіть після повноцінного сну. Також помітила, що набираю вагу, хоча харчуюся як завжди. Мені важко зосередитися, а шкіра стала сухою.'
        },
        symptoms: [
            'Постійна втома',
            'Збільшення ваги',
            'Суха шкіра',
            'Проблеми з концентрацією',
            'Повільний метаболізм'
        ],
        correctHormone: 'T4',
        correctGland: 'thyroid',
        correctDiagnosis: 'Гіпотиреоз (гіпофункція щитоподібної залози)',
        correctSpecialist: 'Ендокринолог',
        correctTests: ['ТТГ', 'Т4', 'Т3'],
        explanation: 'Симптоми вказуют на гіпофункцію щитоподібної залози. Низький рівень тироїдних гормонів (Т3, Т4) сповільнює метаболізм, що призводить до втоми, набору ваги та сухості шкіри.'
    },
    {
        id: 2,
        title: 'Кейс 2: Нервозність та втрата ваги',
        patient: {
            age: 28,
            gender: 'male',
            complaint: 'Привіт! Останні тижні я дуже нервозний, не можу заспокоїтися. Втратив кілька кілограмів, хоча їм більше, ніж зазвичай. Серце б\'ється швидше, руки тремтять. Сон порушений.'
        },
        symptoms: [
            'Нервозність',
            'Втрата ваги',
            'Прискорене серцебиття',
            'Тремор рук',
            'Порушення сну',
            'Підвищена потливость'
        ],
        correctHormone: 'T4',
        correctGland: 'thyroid',
        correctDiagnosis: 'Гіпертиреоз (гіперфункція щитоподібної залози)',
        correctSpecialist: 'Ендокринолог',
        correctTests: ['ТТГ', 'Т4', 'Т3', 'Антитіла до рецепторів ТТГ'],
        explanation: 'Симптоми вказують на гіперфункцію щитоподібної залози. Високий рівень тироїдних гормонів прискорює метаболізм, що призводить до втрати ваги, нервозності та прискореного серцебиття.'
    },
    {
        id: 3,
        title: 'Кейс 3: Постійна спрага та частий сечовипускання',
        patient: {
            age: 45,
            gender: 'male',
            complaint: 'Доброго дня! Останні місяці я відчуваю постійну спрагу та часто ходжу в туалет. Втомлююся швидше, ніж зазвичай. Рани загоюються повільно.'
        },
        symptoms: [
            'Постійна спрага',
            'Часте сечовипускання',
            'Підвищена втома',
            'Повільне загоєння ран',
            'Затуманений зір'
        ],
        correctHormone: 'Insulin',
        correctGland: 'pancreas',
        correctDiagnosis: 'Цукровий діабет (порушення секреції інсуліну)',
        correctSpecialist: 'Ендокринолог',
        correctTests: ['Глюкоза крові натще', 'Глікемічний гемоглобін (HbA1c)', 'Тест на толерантність до глюкози'],
        explanation: 'Симптоми вказують на порушення регуляції глюкози. Недостатність інсуліну або резистентність до нього призводить до підвищення рівня глюкози в крові, що викликає спрагу та частий сечовипускання.'
    },
    {
        id: 4,
        title: 'Кейс 4: Стрес та порушення сну',
        patient: {
            age: 40,
            gender: 'female',
            complaint: 'Привіт! Останні місяці я живу в постійному стресі. Важко засинаю, часто прокидаюся вночі. Відчуваю тривогу, навіть коли немає причин. Збільшилася вага, особливо в області живота.'
        },
        symptoms: [
            'Хронічний стрес',
            'Порушення сну',
            'Тривожність',
            'Збільшення ваги (особливо в області живота)',
            'Втома',
            'Підвищений апетит'
        ],
        correctHormone: 'Cortisol',
        correctGland: 'adrenal',
        correctDiagnosis: 'Гіперкортизолемія (надлишок кортизолу)',
        correctSpecialist: 'Ендокринолог',
        correctTests: ['Кортизол в крові', 'Кортизол в сечі', 'Дексаметазоновий тест'],
        explanation: 'Симптоми вказують на надлишок кортизолу - гормону стресу. Хронічно підвищений рівень кортизолу призводить до порушення сну, збільшення ваги та тривожності.'
    },
    {
        id: 5,
        title: 'Кейс 5: Затримка росту у підлітка',
        patient: {
            age: 14,
            gender: 'male',
            complaint: 'Доброго дня! Мій син значно нижчий за однолітків. Він завжди був найменшим у класі. Фізично слабший за інших дітей. Чи це нормально?'
        },
        symptoms: [
            'Затримка росту',
            'Низький зріст порівняно з однолітками',
            'Слабкість м\'язів',
            'Повільний розвиток',
            'Знижена фізична витривалість'
        ],
        correctHormone: 'GH',
        correctGland: 'pituitary',
        correctDiagnosis: 'Дефіцит гормону росту',
        correctSpecialist: 'Ендокринолог (дитячий)',
        correctTests: ['ІГФ-1 (інсуліноподібний фактор росту)', 'Тест стимуляції гормону росту', 'Рентген кісток для визначення віку'],
        explanation: 'Симптоми вказують на дефіцит гормону росту (СТГ), який виробляється гіпофізом. Цей гормон критично важливий для росту та розвитку в дитячому та підлітковому віці.'
    },
    {
        id: 6,
        title: 'Кейс 6: Порушення сну та циркадних ритмів',
        patient: {
            age: 25,
            gender: 'female',
            complaint: 'Привіт! Останні місяці я не можу нормально заснути. Лягаю в 2-3 години ночі, прокидаюся пізно вранці. Вдень відчуваю сонливість. Це впливає на мою роботу.'
        },
        symptoms: [
            'Порушення сну',
            'Зміщення циркадних ритмів',
            'Денна сонливість',
            'Пізнє засинання',
            'Пізнє пробудження'
        ],
        correctHormone: 'Melatonin',
        correctGland: 'pineal',
        correctDiagnosis: 'Порушення секреції мелатоніну',
        correctSpecialist: 'Сомнолог або Ендокринолог',
        correctTests: ['Рівень мелатоніну в крові', 'Аналіз циркадних ритмів', 'Полісомнографія'],
        explanation: 'Симптоми вказують на порушення секреції мелатоніну - гормону, який регулює сон та циркадні ритми. Мелатонін виробляється епіфізом і його рівень зростає в темряві.'
    },
    {
        id: 7,
        title: 'Кейс 7: Слабкість кісток та м\'язів',
        patient: {
            age: 55,
            gender: 'female',
            complaint: 'Доброго дня! Останні роки я помітила, що кістки стали слабшими. Часто виникають переломи від незначних травм. М\'язи також слабші. Зуби стали крихкими.'
        },
        symptoms: [
            'Слабкість кісток',
            'Часті переломи',
            'Слабкість м\'язів',
            'Крихкість зубів',
            'Болі в кістках'
        ],
        correctHormone: 'PTH',
        correctGland: 'parathyroid',
        correctDiagnosis: 'Гіперпаратиреоз (підвищення паратгормону)',
        correctSpecialist: 'Ендокринолог',
        correctTests: ['Паратгормон (ПТГ)', 'Кальцій в крові', 'Фосфор в крові', 'Щільність кісток (денситометрія)'],
        explanation: 'Симптоми вказують на порушення регуляції кальцію. Підвищений рівень паратгормону призводить до вимивання кальцію з кісток, що робить їх слабкими та схильними до переломів.'
    },
    {
        id: 8,
        title: 'Кейс 8: Порушення менструального циклу',
        patient: {
            age: 30,
            gender: 'female',
            complaint: 'Привіт! Останні півроку мій менструальний цикл став нерегулярним. Іноді затримки на кілька тижнів. Також помітила збільшення волосся на обличчі та тілі. Вага збільшилася.'
        },
        symptoms: [
            'Нерегулярний менструальний цикл',
            'Збільшення волосся (гірсутизм)',
            'Збільшення ваги',
            'Проблеми з зачаттям',
            'Акне'
        ],
        correctHormone: 'Testosterone',
        correctGland: 'gonads',
        correctDiagnosis: 'Гіперандрогенія (підвищення тестостерону)',
        correctSpecialist: 'Гінеколог-ендокринолог',
        correctTests: ['Тестостерон', 'ДГЕА-С', 'Андростендіон', 'УЗД органів малого тазу'],
        explanation: 'Симптоми вказують на підвищення рівня андрогенів (тестостерону) у жінки. Це може бути пов\'язано з порушенням роботи яєчників або наднирників.'
    }
];

function initializeTasks() {
    const container = document.getElementById('tasks-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    clinicalTasks.forEach((task, index) => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'clinical-task';
        taskDiv.id = `task-${task.id}`;
        taskDiv.style.cssText = `
            margin-bottom: 40px;
            padding: 25px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-left: 5px solid #667eea;
        `;
        
        taskDiv.innerHTML = `
            <h3 style="color: #667eea; margin-bottom: 20px;">${task.title}</h3>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin-bottom: 15px;">👤 Звернення пацієнта:</h4>
                <p style="font-style: italic; line-height: 1.6;">"${task.patient.complaint}"</p>
                <p style="margin-top: 10px; color: #666; font-size: 0.9em;">
                    <strong>Вік:</strong> ${task.patient.age} років | 
                    <strong>Стать:</strong> ${task.patient.gender === 'female' ? 'Жінка' : 'Чоловік'}
                </p>
            </div>
            
            <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin-bottom: 15px;">📋 Симптоми:</h4>
                <ul style="margin: 0; padding-left: 20px;">
                    ${task.symptoms.map(s => `<li style="margin-bottom: 8px;">${s}</li>`).join('')}
                </ul>
            </div>
            
            <div style="background: #e7f3ff; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin-bottom: 15px;">🔍 Ваше завдання:</h4>
                <p>Проаналізуйте симптоми та визначте:</p>
                <ol style="margin: 10px 0; padding-left: 20px;">
                    <li>Ймовірний гормон, що порушений</li>
                    <li>Ендокринну залозу</li>
                    <li>Попередній навчальний діагноз</li>
                    <li>До якого спеціаліста звернутися</li>
                    <li>Які аналізи доцільні</li>
                </ol>
            </div>
            
            <div class="task-answers" style="margin-top: 25px;">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">1. Ймовірний гормон:</label>
                    <select id="hormone-${task.id}" class="task-select" style="width: 100%; padding: 10px; border: 2px solid #dee2e6; border-radius: 5px; font-size: 1em;">
                        <option value="">-- Оберіть гормон --</option>
                        ${Object.keys(hormoneData).map(h => `<option value="${h}">${hormoneData[h].name}</option>`).join('')}
                    </select>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">2. Ендокринна залоза:</label>
                    <select id="gland-${task.id}" class="task-select" style="width: 100%; padding: 10px; border: 2px solid #dee2e6; border-radius: 5px; font-size: 1em;">
                        <option value="">-- Оберіть залозу --</option>
                        <option value="pituitary">Гіпофіз</option>
                        <option value="pineal">Епіфіз</option>
                        <option value="thyroid">Щитоподібна залоза</option>
                        <option value="parathyroid">Паращитоподібні залози</option>
                        <option value="adrenal">Наднирники</option>
                        <option value="pancreas">Підшлункова залоза</option>
                        <option value="thymus">Тимус</option>
                        <option value="gonads">Статеві залози</option>
                    </select>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">3. Попередній навчальний діагноз:</label>
                    <input type="text" id="diagnosis-${task.id}" class="task-input" placeholder="Введіть діагноз" style="width: 100%; padding: 10px; border: 2px solid #dee2e6; border-radius: 5px; font-size: 1em;">
                </div>
                
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">4. До якого спеціаліста звернутися:</label>
                    <input type="text" id="specialist-${task.id}" class="task-input" placeholder="Введіть спеціаліста" style="width: 100%; padding: 10px; border: 2px solid #dee2e6; border-radius: 5px; font-size: 1em;">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">5. Які аналізи доцільні (через кому):</label>
                    <input type="text" id="tests-${task.id}" class="task-input" placeholder="Наприклад: ТТГ, Т4, Т3" style="width: 100%; padding: 10px; border: 2px solid #dee2e6; border-radius: 5px; font-size: 1em;">
                </div>
                
                <button onclick="checkTask(${task.id})" class="btn-primary" style="padding: 12px 30px; font-size: 1.1em; cursor: pointer;">
                    ✅ Перевірити відповідь
                </button>
            </div>
            
            <div id="result-${task.id}" class="task-result" style="display: none; margin-top: 25px; padding: 20px; border-radius: 8px;"></div>
        `;
        
        container.appendChild(taskDiv);
    });
}

function checkTask(taskId) {
    const task = clinicalTasks.find(t => t.id === taskId);
    if (!task) return;
    
    const selectedHormone = document.getElementById(`hormone-${taskId}`).value;
    const selectedGland = document.getElementById(`gland-${taskId}`).value;
    const enteredDiagnosis = document.getElementById(`diagnosis-${taskId}`).value.trim().toLowerCase();
    const enteredSpecialist = document.getElementById(`specialist-${taskId}`).value.trim().toLowerCase();
    const enteredTests = document.getElementById(`tests-${taskId}`).value.trim().toLowerCase();
    
    const resultDiv = document.getElementById(`result-${taskId}`);
    resultDiv.style.display = 'block';
    
    let correctCount = 0;
    let totalCount = 5;
    
    // Перевірка гормону
    const hormoneCorrect = selectedHormone === task.correctHormone;
    if (hormoneCorrect) correctCount++;
    
    // Перевірка залози
    const glandCorrect = selectedGland === task.correctGland;
    if (glandCorrect) correctCount++;
    
    // Перевірка діагнозу (часткове співпадіння)
    const diagnosisCorrect = enteredDiagnosis.includes(task.correctDiagnosis.toLowerCase().split(' ')[0]) || 
                            task.correctDiagnosis.toLowerCase().includes(enteredDiagnosis);
    if (diagnosisCorrect) correctCount++;
    
    // Перевірка спеціаліста (часткове співпадіння)
    const specialistCorrect = enteredSpecialist.includes(task.correctSpecialist.toLowerCase()) || 
                              task.correctSpecialist.toLowerCase().includes(enteredSpecialist);
    if (specialistCorrect) correctCount++;
    
    // Перевірка аналізів (перевіряємо наявність хоча б одного правильного)
    const testsArray = enteredTests.split(',').map(t => t.trim());
    const hasCorrectTest = task.correctTests.some(correctTest => 
        testsArray.some(enteredTest => enteredTest.includes(correctTest.toLowerCase()) || correctTest.toLowerCase().includes(enteredTest))
    );
    if (hasCorrectTest && testsArray.length > 0) correctCount++;
    
    let html = '';
    
    if (correctCount === totalCount) {
        html += `<div style="background: #d4edda; padding: 20px; border-radius: 8px; border-left: 4px solid #28a745;">`;
        html += `<h4 style="color: #155724; margin-bottom: 15px;">✅ Відмінно! Всі відповіді правильні!</h4>`;
    } else {
        html += `<div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107;">`;
        html += `<h4 style="color: #856404; margin-bottom: 15px;">📊 Результат: ${correctCount} з ${totalCount} правильних відповідей</h4>`;
    }
    
    html += `<div style="margin-top: 20px;">`;
    html += `<h5 style="margin-bottom: 15px;">📋 Правильні відповіді та пояснення:</h5>`;
    
    html += `<div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">`;
    html += `<p><strong>1. Гормон:</strong> ${hormoneData[task.correctHormone]?.name || task.correctHormone} `;
    html += hormoneCorrect ? '<span style="color: #28a745;">✅ Правильно</span>' : '<span style="color: #dc3545;">❌ Неправильно</span>';
    html += `</p>`;
    html += `</div>`;
    
    html += `<div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">`;
    html += `<p><strong>2. Залоза:</strong> ${getGlandName(task.correctGland)} `;
    html += glandCorrect ? '<span style="color: #28a745;">✅ Правильно</span>' : '<span style="color: #dc3545;">❌ Неправильно</span>';
    html += `</p>`;
    html += `</div>`;
    
    html += `<div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">`;
    html += `<p><strong>3. Діагноз:</strong> ${task.correctDiagnosis} `;
    html += diagnosisCorrect ? '<span style="color: #28a745;">✅ Правильно</span>' : '<span style="color: #dc3545;">❌ Неправильно</span>';
    html += `</p>`;
    html += `</div>`;
    
    html += `<div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">`;
    html += `<p><strong>4. Спеціаліст:</strong> ${task.correctSpecialist} `;
    html += specialistCorrect ? '<span style="color: #28a745;">✅ Правильно</span>' : '<span style="color: #dc3545;">❌ Неправильно</span>';
    html += `</p>`;
    html += `</div>`;
    
    html += `<div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">`;
    html += `<p><strong>5. Аналізи:</strong> ${task.correctTests.join(', ')} `;
    html += hasCorrectTest && testsArray.length > 0 ? '<span style="color: #28a745;">✅ Частково правильно</span>' : '<span style="color: #dc3545;">❌ Неправильно</span>';
    html += `</p>`;
    html += `</div>`;
    
    html += `<div style="background: #e7f3ff; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; margin-top: 20px;">`;
    html += `<h5 style="color: #667eea; margin-bottom: 10px;">🔬 Навчальне пояснення:</h5>`;
    html += `<p style="line-height: 1.6;">${task.explanation}</p>`;
    html += `</div>`;
    
    html += `</div></div>`;
    
    resultDiv.innerHTML = html;
    
    // Прокручуємо до результату
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

