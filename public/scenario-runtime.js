/* Crisis Scenario Runtime v1 — isolated scenario mechanics; visuals intentionally minimal. */
(function(){
 const scenarios={
 finance:{title:"Завод на грани",subtitle:"Сокращение финансирования и дефицит ликвидности",start:{cash:1.8,continuity:48,confidence:54,progress:0,risk:72},success:{cash:1.0,continuity:65,confidence:45,progress:75,risk:25},stages:[
 {code:"F1",name:"Кассовый разрыв",tag:"Этап 1 · Ликвидность",title:"До ближайших платежей не хватает средств",text:"Финансирование предприятия сокращено. Через несколько недель наступают платежи за комплектующие, зарплату и энергоресурсы. Казначейство прогнозирует кассовый разрыв; немедленная остановка закупок может сорвать производственный план.",opts:[["Составить 13-недельный платежный календарь и ранжировать платежи","Сверить поступления и обязательства по неделям; защищать зарплату, энергетику и критичные поставки.", "Появляется прозрачный прогноз, но часть некритичных платежей придется перенести."],["Запросить у собственника краткосрочное пополнение оборотного капитала","Подготовить расчет кассового разрыва и запросить целевое финансирование под подтвержденные обязательства.","Снижает риск ближайшего разрыва, но увеличивает зависимость от решения собственника."],["Приостановить все закупки и платежи, кроме обязательных","Быстро удержать остаток денег, не различая критичные и некритичные позиции.","Касса временно защищена, но поставки могут остановиться, а договорные санкции вырасти."]],effects:[{cash:-.2,continuity:5,confidence:3,progress:15,risk:-12},{cash:1.0,continuity:4,confidence:1,progress:12,risk:-18},{cash:.5,continuity:-15,confidence:-10,progress:5,risk:8}]},
 {code:"F2",name:"Переговоры с кредиторами",tag:"Этап 2 · Обязательства",title:"Поставщики требуют оплату по просроченным счетам",text:"Поставщики ключевых компонентов уведомили о возможном переводе предприятия на предоплату. Одновременно есть обязательства перед несколькими некритичными контрагентами. Нужно договориться, не потеряв снабжение.",opts:[["Согласовать адресную реструктуризацию с ключевыми поставщиками","Предложить график частичных платежей по критичным компонентам и зафиксировать условия письменно.","Сохраняет критичное снабжение, но требует дисциплины исполнения нового графика."],["Оплатить критичные счета, перенести некритичные платежи по договоренности","Выделить платежи, непосредственно связанные с продолжением выпуска; заранее уведомить контрагентов.","Снижает производственный риск, но переговорная нагрузка и репутационные издержки остаются."],["Использовать факторинг подтвержденной дебиторской задолженности","Получить ликвидность под ожидаемые платежи клиентов, предварительно сравнив комиссию и регресс.","Ускоряет поступление денег, но финансовая услуга уменьшает маржу."]],effects:[{cash:-.35,continuity:12,confidence:5,progress:18,risk:-18},{cash:-.5,continuity:10,confidence:2,progress:15,risk:-12},{cash:.65,continuity:4,confidence:0,progress:14,risk:-8}]},
 {code:"F3",name:"Снижение затрат без остановки",tag:"Этап 3 · Операционная экономика",title:"Нужно сократить расходы, не сорвав выпуск",text:"Первичная проверка выявила расходы на срочную логистику, низкооборачиваемые запасы и неравномерную загрузку оборудования. Резкое сокращение персонала или профилактики может ухудшить выпуск.",opts:[["Пересмотреть график смен и производственную программу по подтвержденному спросу","Убрать лишние переналадки и выпуск в запас; согласовать изменение графика с персоналом.","Экономия умеренная, зато меньше риск остановок и накопления ненужных запасов."],["Сократить срочную логистику через консолидацию поставок","Объединить партии и согласовать окна доставки с поставщиками и складом.","Снижает расходы, но требует точного планирования и достаточного запаса критичных деталей."],["Заморозить профилактическое обслуживание и обучение до улучшения кассы","Перенести расходы, которые не дают немедленного денежного эффекта.","Краткосрочно высвобождает средства, но увеличивает вероятность поломок и ошибок."]],effects:[{cash:.25,continuity:8,confidence:4,progress:16,risk:-10},{cash:.3,continuity:6,confidence:2,progress:14,risk:-8},{cash:.6,continuity:-14,confidence:-12,progress:6,risk:15}]},
 {code:"F4",name:"Восстановление оборотного капитала",tag:"Этап 4 · Денежный цикл",title:"Деньги за отгруженную продукцию поступают с задержкой",text:"Коммерческий блок сообщает, что часть дебиторской задолженности просрочена. Склад готовой продукции содержит позиции, не привязанные к ближайшим заказам. Требуется ускорить денежный цикл.",opts:[["Провести сверку дебиторской задолженности и адресную работу с должниками","Сверить акты, документы и спорные позиции; назначить ответственных по крупным платежам.","Ускоряет поступления без дополнительного финансирования, но зависит от контрагентов."],["Согласовать с клиентами частичную предоплату за будущие поставки","Предложить скидку или фиксирование цены только при экономически оправданном авансе.","Улучшает кассу, но часть маржи придется уступить."],["Реализовать избыточные и непрофильные запасы после проверки потребности","Отделить действительно лишние материалы от страхового запаса критичных деталей.","Высвобождает оборотные средства, но поспешная продажа может создать дефицит."]],effects:[{cash:.6,continuity:5,confidence:4,progress:18,risk:-12},{cash:.8,continuity:4,confidence:3,progress:16,risk:-10},{cash:.45,continuity:-4,confidence:0,progress:12,risk:-5}]},
 {code:"F5",name:"Закрепление финансовой устойчивости",tag:"Этап 5 · Контроль",title:"Нужно закрепить новый режим финансового управления",text:"Кассовый разрыв удалось сократить, однако предприятие остается уязвимым к задержкам оплат и скачкам закупочных цен. Руководству необходимо утвердить правила контроля, чтобы кризис не повторился.",opts:[["Утвердить еженедельный платежный комитет и лимиты обязательств","Ввести rolling-прогноз денежных средств, владельцев платежей и пороги эскалации.","Укрепляет управляемость; требует регулярной дисциплины руководителей."],["Заключить рамочные соглашения с поставщиками по критичным позициям","Согласовать графики, условия отсрочки и процедуру раннего предупреждения о риске.","Стабилизирует снабжение, но уменьшает свободу выбора контрагентов."],["Сохранить антикризисный режим экономии без формализованных правил","Продолжать ручное согласование расходов по ситуации.","Не требует внедрения процессов, но контроль может ослабнуть после кризиса."]],effects:[{cash:-.15,continuity:8,confidence:6,progress:24,risk:-18},{cash:-.2,continuity:10,confidence:4,progress:20,risk:-15},{cash:.25,continuity:-5,confidence:-5,progress:8,risk:8}]}]},
 supply:{title:"Поставщик ушёл",subtitle:"Прекращение поставок иностранного критичного компонента",start:{cash:3.2,continuity:42,confidence:55,progress:0,risk:78},success:{cash:.5,continuity:70,confidence:45,progress:75,risk:25},stages:[
 {code:"S1",name:"Оценка остатка и критичности",tag:"Этап 1 · Запасы",title:"Иностранный поставщик прекратил отгрузки",text:"Поставщик критичного узла уведомил о прекращении поставок. На складе есть ограниченный остаток, а производственная программа рассчитана на прежний график. Нужно установить реальный запас в днях и определить, какие заказы под угрозой.",opts:[["Провести физическую сверку остатков и незавершенного производства","Сопоставить складские данные, партии в цехах и подтвержденные потребности.","Получаем точную картину, но часть управленческого времени уйдет на пересчет."],["Распределить остаток по заказам с наибольшей критичностью и договорными сроками","Установить приоритеты выдачи компонента, документируя исключения.","Снижает риск срыва важнейших поставок, но отдельные заказы будут перенесены."],["Сохранить прежний график выпуска до подтверждения дефицита","Не менять план, пока склад не покажет фактическую нехватку.","Избегает преждевременной перестройки, но риск внезапного остановочного дефицита высок."]],effects:[{cash:-.15,continuity:12,confidence:4,progress:12,risk:-15},{cash:-.2,continuity:10,confidence:3,progress:15,risk:-12},{cash:0,continuity:-12,confidence:-5,progress:3,risk:12}]},
 {code:"S2",name:"Поиск российского аналога",tag:"Этап 2 · Поставщики",title:"Нужно сформировать пул российских производителей",text:"Снабжение выявило несколько потенциальных отечественных поставщиков. Их изделия нельзя считать взаимозаменяемыми без проверки материала, посадочных размеров, характеристик и стабильности качества.",opts:[["Запросить технические предложения и документы у нескольких производителей","Сравнить спецификации, сроки, происхождение и производственные возможности.","Снижает зависимость от одного кандидата, но занимает время специалистов."],["Выбрать наиболее близкий аналог по спецификации для ускоренной оценки","Сформировать первичный кандидат по техническому соответствию, не утверждая замену окончательно.","Ускоряет начало проверки, но может ограничить конкуренцию и альтернативы."],["Закупить доступный отечественный компонент без полной технической оценки","Попытаться быстро восстановить снабжение за счет наличия на рынке.","Быстрое решение, но высокий риск несовместимости, брака и переделок."]],effects:[{cash:-.25,continuity:8,confidence:5,progress:15,risk:-12},{cash:-.2,continuity:10,confidence:3,progress:12,risk:-8},{cash:-.1,continuity:5,confidence:-8,progress:8,risk:18}]},
 {code:"S3",name:"Квалификация и испытания",tag:"Этап 3 · Качество",title:"Аналог требует технической квалификации",text:"Конструкторская служба и ОТК должны подтвердить соответствие компонента требованиям изделия. Потребуются образцы, входной контроль и испытания на сборке; формальная замена по названию недопустима.",opts:[["Провести входной контроль, измерения и испытания образцов по согласованной программе","Зафиксировать критерии приемки и результаты в протоколе.","Уменьшает технический риск, но требует образцов и лабораторного времени."],["Организовать ограниченную опытную сборку под контролем ОТК","Проверить реальную совместимость на ограниченной партии с критериями остановки.","Показывает поведение в процессе, но пилот временно занимает производственные ресурсы."],["Принять компонент по документам поставщика без испытаний","Опираясь на сертификаты и паспорт, пропустить собственную квалификацию.","Экономит время, но оставляет риск скрытого несоответствия."]],effects:[{cash:-.4,continuity:8,confidence:6,progress:20,risk:-22},{cash:-.35,continuity:12,confidence:5,progress:18,risk:-18},{cash:-.05,continuity:4,confidence:-10,progress:5,risk:20}]},
 {code:"S4",name:"Переход на серийные поставки",tag:"Этап 4 · Переход",title:"Нужно согласовать условия и объем первой поставки",text:"Пилотная проверка дала предварительно приемлемые результаты. Теперь предстоит согласовать объем, сроки, упаковку, прослеживаемость партий, рекламационный порядок и контроль первых серийных поставок.",opts:[["Заключить рамочный договор с контрольными точками качества и поэтапным объемом","Ввести приемку первых партий с усиленным контролем и понятными критериями претензий.","Стабилизирует переход, но договорные и контрольные процедуры потребуют времени."],["Разделить объем между двумя квалифицированными российскими поставщиками","Снизить риск повторной зависимости при условии технической квалификации обоих.","Повышает устойчивость, но усложняет управление качеством и логистикой."],["Разместить крупный заказ у единственного кандидата ради цены","Сконцентрировать объем для получения коммерческих условий.","Может снизить цену, но возвращает риск зависимости от одного поставщика."]],effects:[{cash:-.45,continuity:15,confidence:6,progress:20,risk:-18},{cash:-.6,continuity:18,confidence:5,progress:22,risk:-22},{cash:-.25,continuity:10,confidence:0,progress:12,risk:5}]},
 {code:"S5",name:"Закрепление снабжения",tag:"Этап 5 · Устойчивость",title:"Нужно предотвратить повторение остановки",text:"Поставки аналога восстановлены, но требуется настроить управление риском: контроль сроков, запас критичности, мониторинг качества и резервные источники.",opts:[["Ввести оценку поставщика по качеству, срокам и реакции на претензии","Ежемесячно анализировать показатели и назначить владельца риска поставки.","Создает раннее предупреждение, требует регулярной работы снабжения и ОТК."],["Утвердить норматив страхового запаса на основе срока поставки и вариативности спроса","Рассчитать запас по данным потребления, не задавая произвольный фиксированный объем.","Повышает устойчивость, но связывает часть оборотных средств."],["Оставить закупки по фактической потребности без резервного источника","Не увеличивать склад и не создавать дополнительные процедуры.","Снижает затраты хранения, но оставляет компанию уязвимой к сбоям."]],effects:[{cash:-.2,continuity:10,confidence:5,progress:22,risk:-18},{cash:-.5,continuity:12,confidence:3,progress:18,risk:-15},{cash:.2,continuity:-8,confidence:-4,progress:7,risk:12}]}]},
 staff:{title:"Людей не хватает",subtitle:"Дефицит производственного персонала и оценка автоматизации",start:{cash:4.0,continuity:45,confidence:48,progress:0,risk:75},success:{cash:.5,continuity:70,confidence:50,progress:75,risk:25},stages:[
 {code:"H1",name:"Диагностика нехватки",tag:"Этап 1 · Персонал",title:"Кадровый дефицит ограничивает производственный выпуск",text:"Вакансии сборщиков остаются открытыми, опытные сотрудники работают сверхурочно. Нужно установить, какие операции действительно ограничивают выпуск и насколько нехватка связана с квалификацией, графиком или численностью.",opts:[["Снять загрузку по операциям и сменам, проверить трудоемкость и узкие места","Собрать фактические данные по выпуску, простоям, сверхурочным и квалификации.","Позволяет адресно направить меры, но требует времени мастеров и аналитиков."],["Стабилизировать графики и временно перераспределить квалифицированных работников","Закрыть наиболее критичную операцию на период диагностики, не перегружая смены чрезмерно.","Поддерживает выпуск, но может временно ослабить соседние участки."],["Увеличить сверхурочные на всех участках до закрытия вакансий","Поддержать выпуск без изменения организации труда.","Краткосрочно дает мощность, но повышает утомляемость, расходы и риск ошибок."]],effects:[{cash:-.2,continuity:10,confidence:5,progress:12,risk:-12},{cash:-.35,continuity:12,confidence:4,progress:10,risk:-10},{cash:-.5,continuity:8,confidence:-12,progress:5,risk:12}]},
 {code:"H2",name:"Найм и подготовка",tag:"Этап 2 · Квалификация",title:"Новые сотрудники не смогут сразу работать самостоятельно",text:"Рынок труда не дает мгновенного притока опытных сборщиков. Предприятие может развивать наставничество, привлекать сотрудников с близкими навыками и пересмотреть требования к вакансиям.",opts:[["Запустить набор с практической оценкой навыков и программу наставничества","Подбирать кандидатов по базовым навыкам, назначить наставников и план освоения операций.","Увеличивает кадровый поток, но наставники временно теряют часть производительного времени."],["Обучить работников смежных участков на критичной операции","Сформировать матрицу навыков и допуски, проводить обучение в контролируемом режиме.","Повышает гибкость, но требует подтверждения квалификации и временного резерва."],["Снизить требования к квалификации и сразу допустить новых работников к самостоятельной сборке","Ускорить выход на смену без полноценного обучения.","Быстро закрывает численность, но резко повышает риск брака и травм."]],effects:[{cash:-.55,continuity:10,confidence:8,progress:18,risk:-15},{cash:-.35,continuity:12,confidence:7,progress:15,risk:-12},{cash:-.15,continuity:8,confidence:-12,progress:7,risk:18}]},
 {code:"H3",name:"Выбор автоматизации",tag:"Этап 3 · Технология",title:"Нужно выбрать, какую операцию автоматизировать",text:"Техническая служба выявила повторяющуюся операцию, потенциально подходящую для автоматизации. Рассматриваются роботизированная ячейка (например, ABB), машинное зрение для контроля и ИИ-помощник для инженерной документации. Эти инструменты решают разные задачи и не заменяют друг друга.",opts:[["Подготовить технико-экономическое обоснование роботизированной ячейки ABB для повторяющейся операции","Проверить цикл, безопасность, интеграцию, стоимость владения и требования к оператору.","Может высвободить рабочее время на конкретной операции, но потребует инвестиций и интеграции."],["Пилотировать машинное зрение для контроля дефектов на ограниченном участке","Оценить доступность изображений, критерии дефекта, ложные срабатывания и контроль ОТК.","Снижает нагрузку на отдельные контрольные операции, но не закрывает нехватку сборщиков напрямую."],["Внедрить Siemens Industrial Copilot для поддержки инженерных задач и документации","Проверить доступность лицензии/инфраструктуры и измерить эффект на инженерное время.","Может поддержать инженеров, но не заменяет физический труд сборщиков и требует валидации."]],effects:[{cash:-.8,continuity:12,confidence:5,progress:20,risk:-15},{cash:-.45,continuity:8,confidence:6,progress:17,risk:-12},{cash:-.3,continuity:4,confidence:3,progress:12,risk:-8}]},
 {code:"H4",name:"Пилот и адаптация",tag:"Этап 4 · Проверка",title:"Пилот должен подтвердить эффект и безопасность",text:"Выбранная технология требует ограниченного пилота: определить базовый уровень, измерить цикл, качество, простои и реакцию работников. Необходимо сохранить ручной резерв на случай отказа.",opts:[["Провести пилот на одной операции с критериями остановки и обучением операторов","Сравнить результаты до и после: цикл, качество, безопасность, простои и обслуживание.","Дает проверяемую картину, но пилот временно занимает производственные и инженерные ресурсы."],["Расширить автоматизацию сразу на несколько участков после первичной оценки","Ускорить потенциальный эффект при наличии бюджета и готовности инфраструктуры.","Может ускорить преобразование, но повышает масштаб риска интеграции."],["Отложить пилот и продолжить только кадровые меры","Не вкладывать средства в технологию до стабилизации найма и обучения.","Снижает инвестиционный риск, но сохраняет зависимость от доступности работников."]],effects:[{cash:-.45,continuity:14,confidence:8,progress:20,risk:-18},{cash:-1.0,continuity:18,confidence:-5,progress:25,risk:8},{cash:-.15,continuity:5,confidence:4,progress:10,risk:-5}]},
 {code:"H5",name:"Закрепление новой модели",tag:"Этап 5 · Устойчивость",title:"Нужно закрепить изменения без перегрузки команды",text:"Пилотные результаты собраны. Руководству необходимо решить, как масштабировать практику, поддерживать квалификацию и контролировать реальный эффект без завышенных обещаний.",opts:[["Утвердить поэтапное расширение с KPI безопасности, качества и времени цикла","Масштабировать только после прохождения контрольных критериев и обучения персонала.","Снижает риск и создает устойчивую систему, но расширение будет постепенным."],["Закрепить матрицу навыков, наставничество и регулярную оценку загрузки","Развивать гибкость персонала параллельно с ограниченной автоматизацией.","Повышает кадровую устойчивость, но требует регулярного управленческого внимания."],["Считать пилот завершенным и отказаться от мониторинга после запуска","Не создавать дополнительных процедур оценки.","Экономит ресурсы управления, но эффект и риски могут остаться незамеченными."]],effects:[{cash:-.25,continuity:12,confidence:8,progress:24,risk:-18},{cash:-.3,continuity:10,confidence:10,progress:22,risk:-15},{cash:.1,continuity:-8,confidence:-8,progress:8,risk:12}]}]}
 };

 // Build a detailed end-of-crisis debrief from actual decisions and modeled metric changes.
 function buildCrisisDebrief(goal,metrics,decisionRecords,passed,scenarioConfig){
  const esc=function(value){return String(value==null?"":value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");};
  const fmt=function(value,digits){return Number(value||0).toFixed(digits==null?0:digits).replace(".",",");};
  const signed=function(value,digits){const n=Number(value||0);return (n>0?"+":"")+fmt(n,digits);};
  const checks=[
   ["Денежный резерв",metrics.cash,goal.cash,metrics.cash>=goal.cash,"млн ₽",2],
   ["Устойчивость выпуска",metrics.continuity,goal.continuity,metrics.continuity>=goal.continuity,"/100",0],
   ["Доверие команды",metrics.confidence,goal.confidence,metrics.confidence>=goal.confidence,"%",0],
   ["Прогресс антикризисного плана",metrics.progress,goal.progress,metrics.progress>=goal.progress,"%",0],
   ["Критические риски",metrics.risk,goal.risk,metrics.risk<=goal.risk,"%",0]
  ];
  const passedCount=checks.filter(function(item){return item[3];}).length;
  const status=passed?"Устойчивое преодоление кризиса":passedCount>=4?"Почти достигнута устойчивость":passedCount>=2?"Частичная стабилизация":"Кризис не стабилизирован";
  const checkHtml=checks.map(function(item){
   const fact=fmt(item[1],item[5])+item[4],target=(item[0]==="Критические риски"?"не выше ":"не ниже ")+fmt(item[2],item[5])+item[4];
   const color=item[3]?"#62d49b":"#ff8b83";
   return "<div style='display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:8px;align-items:center;padding:9px 10px;border-bottom:1px solid #294255'><strong style='color:#e5eff7'>"+esc(item[0])+"</strong><span style='color:#a9c5d8'>Факт "+esc(fact)+" · цель "+esc(target)+"</span><strong style='color:"+color+"'>"+(item[3]?"✓ Выполнено":"✕ Не выполнено")+"</strong></div>";
  }).join("");
  const upstreamMap={finance:{F2:["F1"],F3:["F1"],F4:["F1"]},supply:{S4:["S2","S3"],S5:["S3"]},staff:{H4:["H3"],H5:["H3"]}};
  const byCode=Object.create(null);decisionRecords.forEach(function(record){if(record.scenarioDecision)byCode[record.scenarioDecision.code]=record.scenarioDecision;});
  const metricNames={cash:"резерв, млн ₽",continuity:"устойчивость выпуска, п.п.",confidence:"доверие команды, п.п.",progress:"прогресс плана, п.п.",risk:"критические риски, п.п."};
  const decisionHtml=decisionRecords.map(function(record){
   const d=record.scenarioDecision;if(!d)return "";
   const delta=d.metricDelta||{};
   const deltas=Object.keys(metricNames).map(function(key){
    const value=Number(delta[key]||0);if(Math.abs(value)<0.0001)return "";
    const favorable=(key==="risk"?value<=0:value>=0),color=favorable?"#62d49b":"#ff8b83";
    return "<span style='display:inline-block;margin:3px 5px 3px 0;padding:4px 7px;border-radius:6px;background:#142b3b;color:"+color+"'>"+esc(metricNames[key])+": "+esc(signed(value,key==="cash"?2:0))+"</span>";
   }).join("");
   const profileDelta=(d.profileLabels||[]).map(function(label,j){
    const value=Number((d.profileDelta||[])[j]||0);if(!value)return "";
    return "<span style='display:inline-block;margin:3px 5px 3px 0;padding:4px 7px;border-radius:6px;background:#1a3446;color:"+(value>=0?"#62d49b":"#ff8b83")+"'>"+esc(label)+": "+esc(signed(value,0))+"</span>";
   }).join("");
   let causal="";
   if(d.dependencyNote){
    const sourceCodes=(upstreamMap[scenarioConfig.key]||{})[d.code]||[];
    const links=sourceCodes.map(function(code){const upstream=byCode[code];return upstream?"Ранее принятое решение («"+esc(upstream.choice)+"», "+esc(code)+")":"Ранее принятое решение ("+esc(code)+")";}).join(" + ");
    causal="<div style='margin-top:8px;padding:9px 10px;border-left:3px solid #e7b45b;background:#302719;color:#f2d9a8'><strong>Причинная связь в модели:</strong> "+(links?links+" → ":"")+esc(d.dependencyNote)+"</div>";
   }else{
    causal="<div style='margin-top:8px;padding:9px 10px;border-left:3px solid #61b8e8;background:#142b3b;color:#b9d8ec'><strong>Прямая цепочка в модели:</strong> выбранное действие → "+esc(d.rationale)+" → изменения показателей выше.</div>";
   }
   return "<article style='margin:10px 0;padding:12px;border:1px solid #294255;border-radius:10px;background:linear-gradient(145deg,#132b3b,#0d1a26)'><div style='color:#8fb9d5;font-size:11px;letter-spacing:.05em'>ХОД "+esc(d.turn)+" · "+esc(d.code)+" — "+esc(d.name)+"</div><strong style='display:block;margin:5px 0;color:#f0f6fb;font-size:14px'>"+esc(d.choice)+"</strong><p style='margin:5px 0;color:#a9c5d8;line-height:1.55'>"+esc(d.rationale)+"</p><div style='margin-top:7px'>"+deltas+profileDelta+"</div>"+causal+"</article>";
  }).join("");
  return "<section style='margin-top:12px;padding:14px;border:1px solid #41627a;border-radius:12px;background:#0d1b27;color:#e5eff7'><h3 style='margin:0 0 7px;font-size:18px;color:#eaf6ff'>Разбор кризиса: "+esc(status)+"</h3><p style='margin:0 0 12px;color:#a9c5d8'>Выполнено критериев устойчивости: <strong style='color:#eaf6ff'>"+passedCount+" из 5</strong>. Оценка основана на фактических итоговых показателях сценарной модели.</p><div style='border:1px solid #294255;border-radius:9px;overflow:hidden'>"+checkHtml+"</div><h3 style='margin:18px 0 8px;font-size:16px;color:#eaf6ff'>Решения и последствия по ходам</h3><p style='margin:0 0 8px;color:#a9c5d8'>Цепочка отражает текущую логику сценария: выбранное решение, механизм, изменения KPI и специальные связи с предыдущими ходами, если они сработали.</p>"+decisionHtml+"<h3 style='margin:18px 0 7px;font-size:16px;color:#eaf6ff'>Что важно вынести из кризиса</h3><p style='margin:0;color:#b9d8ec;line-height:1.6'>Причинные связи отображаются только для зависимостей, которые действительно сработали в этой партии; это не свободная генерация объяснений.</p></section>";
 }

 window.startScenarioRuntime=function(key){
  const cfg=scenarios[key];if(!cfg)return;
  window.activeScenarioKey=key;
  stages.splice(0,stages.length,...cfg.stages);
  game.turn=0;game.money=cfg.start.cash;game.shipped=cfg.start.continuity;game.trust=cfg.start.confidence;game.impl=cfg.start.progress;game.late=cfg.start.risk;game.selected=null;game.done=false;game.journal=[];game.orderShip=[0,0,0];game.chosen=[];game.opsUsed=false;game.opsNote="";
  const initialProfile={finance:[45,45,45],supply:[25,20,15],staff:[25,20,35]}[key]||[25,20,15];
  game.scenario={key,metrics:{...cfg.start,special:[...initialProfile]},success:cfg.success,special:[...initialProfile]};
  window.scenarioRuntimeActive=true;
  const labels=document.querySelectorAll(".kpi .label");
  const values=Object.keys(labels).length;
  if(values>=5){labels[0].childNodes[0].textContent="Денежный резерв ";labels[1].childNodes[0].textContent="Устойчивость выпуска ";labels[2].childNodes[0].textContent="Доверие персонала ";labels[3].childNodes[0].textContent="Преодоление кризиса ";labels[4].childNodes[0].textContent="Критические риски ";}
  document.querySelectorAll(".kpi .sub")[0].textContent="Остаток денежных средств · млн ₽";
  document.querySelectorAll(".kpi .sub")[1].textContent="Оценка непрерывности производства";
  document.querySelectorAll(".kpi .sub")[2].textContent="Поддержка команды";
  document.querySelectorAll(".kpi .sub")[3].textContent="Прогресс стабилизации";
  document.querySelectorAll(".kpi .sub")[4].textContent="Уровень открытых кризисных рисков";
  document.querySelectorAll(".kpi .info").forEach((el,i)=>el.setAttribute("data-tip",["Свободный денежный остаток сценария; решения изменяют его, включая затраты и возможные поступления.","Условная оценка непрерывности выпуска в кризисе. Это сценарный индикатор, не фактическая производственная статистика.","Сценарная оценка поддержки команды и доверия к действиям руководства.","Суммарный прогресс прохождения кризисных этапов; успешный финал также требует выполнения критериев устойчивости.","Оценка оставшихся критических рисков. Меньше — лучше."][i]));
  document.getElementById("pageTitle").textContent=cfg.title;
  document.getElementById("shipSub").textContent=cfg.subtitle;
  // Make selected crisis unmistakable in the live game header and overview.
  let crisisBanner=document.getElementById("liveCrisisBanner");
  if(!crisisBanner){
    crisisBanner=document.createElement("div");crisisBanner.id="liveCrisisBanner";
    crisisBanner.style.cssText="margin:0 0 14px;padding:13px 16px;border:1px solid #4d7894;border-left:5px solid #61b8e8;border-radius:10px;background:linear-gradient(90deg,#17364b,#0d1b27);color:#eaf6ff;font-size:13px;line-height:1.55";
    const topbar=document.querySelector(".topbar");if(topbar&&topbar.parentNode)topbar.parentNode.insertBefore(crisisBanner,topbar.nextSibling);
  }
  const banners={
   finance:{label:"АКТИВНЫЙ КРИЗИС · ФИНАНСЫ",goal:"Ключевая задача: удержать ликвидность, договориться с кредиторами и восстановить оборотный капитал."},
   supply:{label:"АКТИВНЫЙ КРИЗИС · ИМПОРТОЗАМЕЩЕНИЕ",goal:"Ключевая задача: подобрать отечественный аналог, провести квалификацию и вернуть устойчивость поставок."},
   staff:{label:"АКТИВНЫЙ КРИЗИС · ДЕФИЦИТ КАДРОВ",goal:"Ключевая задача: закрыть дефицит навыков через найм, обучение и проверяемые технологические решения."}
  };
  crisisBanner.innerHTML="<strong>"+banners[key].label+"</strong><br>"+banners[key].goal+"<br><span style='color:#a9c5d8'>Текущий этап: "+cfg.stages[0].code+" · "+cfg.stages[0].name+"</span>";
  render();switchView("decision");
 };
 const originalConfirm=window.confirmDecision;
 window.confirmDecision=function(){
  if(!window.scenarioRuntimeActive||!game.scenario){return originalConfirm();}
  if(game.selected===null||game.done)return;
  const st=stage(),idx=game.selected,opt=st.opts[idx],eff={...st.effects[idx]},m=game.scenario.metrics;
  const before={...m};
  // Cross-stage decision dependencies make choices have downstream consequences.
  if(!game.scenario.decisions)game.scenario.decisions={};
  const prior=game.scenario.decisions;
  let dependencyNote="";
  if(game.scenario.key==="finance"){
    if(st.code==="F1")prior.cashPlan=idx;
    if(st.code==="F2"&&prior.cashPlan===0&&idx!==2){eff.cash+=0.15;eff.confidence+=2;eff.risk-=4;dependencyNote="Платёжный календарь из этапа F1 помог согласовать адресные условия с кредиторами.";}
    if(st.code==="F4"&&prior.cashPlan===0&&idx===0){eff.cash+=0.2;eff.progress+=3;dependencyNote="Ранжирование платежей и сверка обязательств ускорили возврат дебиторской задолженности.";}
    if(st.code==="F3"&&prior.cashPlan===2){eff.continuity-=4;eff.risk+=5;dependencyNote="Ранее замороженные закупки создали дополнительную нагрузку при снижении затрат.";}
  }
  if(game.scenario.key==="supply"){
    if(st.code==="S2")prior.supplierSearch=idx;
    if(st.code==="S3")prior.qualification=idx;
    if(st.code==="S4"&&prior.qualification===2){eff.cash-=0.2;eff.continuity-=8;eff.confidence-=8;eff.risk+=15;dependencyNote="Переход к серии без испытаний привёл к усиленному входному контролю, задержкам и риску несоответствия.";}
    if(st.code==="S4"&&prior.qualification!==2&&prior.supplierSearch===0&&idx===1){eff.continuity+=4;eff.confidence+=2;eff.risk-=4;dependencyNote="Конкурирующий пул поставщиков и подтверждённая квалификация позволили разделить объём устойчивее.";}
    if(st.code==="S5"&&prior.qualification===2){eff.continuity-=5;eff.risk+=8;dependencyNote="Незакрытые риски технической квалификации сохраняются в серийных поставках.";}
  }
  if(game.scenario.key==="staff"){
    if(st.code==="H3")prior.technology=idx;
    if(st.code==="H4"){
      if(prior.technology===0&&idx===0){eff.continuity+=5;eff.confidence+=3;eff.risk-=5;dependencyNote="Пилот роботизированной ячейки с критериями остановки подтвердил управляемый переход.";}
      if(prior.technology===0&&idx===1){eff.continuity-=4;eff.risk+=7;dependencyNote="Расширение роботизации до полноценного пилота повысило риск интеграции и остановок.";}
      if(prior.technology===1&&idx===0){eff.confidence+=3;eff.risk-=4;dependencyNote="Пилот машинного зрения подтвердил критерии качества, но не устранил дефицит сборщиков.";}
      if(prior.technology===2&&idx===0){eff.progress+=3;eff.confidence+=2;dependencyNote="Пилот Siemens Industrial Copilot показал эффект в инженерных задачах; производственный дефицит остаётся.";}
      if(prior.technology===2&&idx===1){eff.cash-=0.2;eff.risk+=5;dependencyNote="Масштабирование инженерного ИИ без ограниченного пилота увеличило расходы и интеграционные риски.";}
    }
    if(st.code==="H5"&&prior.technology===1){eff.continuity-=3;dependencyNote="Машинное зрение улучшает контроль качества, но требует отдельного решения по нехватке рабочих рук.";}
  }
  if(dependencyNote)game.scenario.lastDependency=dependencyNote;
  // Scenario-specific capability tracks: choices affect the operating solution, not only generic KPIs.
  const profileTracks={
   finance:{labels:["Платёжная дисциплина","Надёжность критичных поставок","Контроль затрат"],values:[45,45,45],
    gains:[[12,4,-10],[10,8,-8],[8,6,-12],[10,4,-6],[12,10,-8]]},
   supply:{labels:["Квалификация аналога","Устойчивость цепочки поставок","Готовность серийного перехода"],values:[25,20,15],
    gains:[[10,8,-10],[12,8,-8],[14,10,-12],[12,14,-8],[10,12,-10]]},
   staff:{labels:["Покрытие дефицита навыков","Готовность автоматизации","Безопасность технологического перехода"],values:[25,20,35],
    gains:[[12,8,-10],[10,12,-8],[12,14,-10],[12,8,-12],[14,12,-10]]}
  };
  const profile=profileTracks[game.scenario.key];
  const trackRow=profile.gains[game.turn]||[0,0,0];
  const trackChanges=trackRow.map((v,j)=>idx===0?v:idx===1?Math.round(v*.65):Math.round(-v*.8));
  if(!game.scenario.special)game.scenario.special=[...profile.values];
  game.scenario.special=game.scenario.special.map((v,j)=>Math.max(0,Math.min(100,v+trackChanges[j])));
  game.scenario.metrics.special=[...game.scenario.special];
  m.special=[...game.scenario.special];
  game.scenario.special=[...m.special];
  const profileImpact=profile.labels.map((label,j)=>label+": "+(trackChanges[j]>=0?"+":"")+trackChanges[j]+" п.п. (текущее значение "+m.special[j]+")").join("; ");
  m.cash=Math.max(0,+(m.cash+eff.cash).toFixed(2));m.continuity=Math.max(0,Math.min(100,m.continuity+eff.continuity));m.confidence=Math.max(0,Math.min(100,m.confidence+eff.confidence));m.progress=Math.max(0,Math.min(100,m.progress+eff.progress));m.risk=Math.max(0,Math.min(100,m.risk+eff.risk));
  game.money=m.cash;game.shipped=m.continuity;game.trust=m.confidence;game.impl=m.progress;game.late=m.risk;
  const impact=(dependencyNote?dependencyNote+"\\n\\n":"")+"Профильное последствие: "+profileImpact+".\\n\\nПоследствия выбранного действия: денежный резерв "+(eff.cash>=0?"+":"")+eff.cash.toFixed(2).replace(".",",")+" млн ₽; устойчивость выпуска "+(eff.continuity>=0?"+":"")+eff.continuity+" п.п.; доверие "+(eff.confidence>=0?"+":"")+eff.confidence+" п.п.; прогресс кризисного плана "+(eff.progress>=0?"+":"")+eff.progress+" п.п.; критические риски "+(eff.risk>=0?"+":"")+eff.risk+" п.п.";
  game.journal.push({stage:st.code,choice:opt[0],effect:opt[2]+" "+impact,scenarioDecision:{turn:game.turn+1,code:st.code,name:st.name,optionIndex:idx,choice:opt[0],rationale:opt[2],dependencyNote:dependencyNote,metricBefore:{cash:before.cash,continuity:before.continuity,confidence:before.confidence,progress:before.progress,risk:before.risk,special:Array.isArray(before.special)?before.special.slice():[]},metricAfter:{cash:m.cash,continuity:m.continuity,confidence:m.confidence,progress:m.progress,risk:m.risk,special:Array.isArray(m.special)?m.special.slice():[]},metricDelta:{cash:+(m.cash-before.cash).toFixed(2),continuity:Math.round(m.continuity-before.continuity),confidence:Math.round(m.confidence-before.confidence),progress:Math.round(m.progress-before.progress),risk:Math.round(m.risk-before.risk)},profileLabels:profile.labels.slice(),profileDelta:trackChanges.slice()}});game.chosen.push(idx);
  document.getElementById("impactTitle").textContent="ЭТАП "+(game.turn+1)+" · ПОСЛЕДСТВИЯ РЕШЕНИЯ";
  document.getElementById("impactCopy").textContent=opt[2]+"\n\n"+impact;
  document.getElementById("turnImpact").style.display="flex";
  showStoryToast("ЭТАП "+(game.turn+1)+" · "+st.name,opt[2]+"\n\n"+impact);
  game.turn++;
  // Reveal replacement-manager dossier sections as crisis decisions progress.
  // The crisis campaign has five turns; this is isolated from legacy campaign mode.
  if(window.replacementHireTurn){
   Object.keys(window.replacementHireTurn).forEach(function(key){
    const hire=window.replacementHireTurn[key];if(!hire)return;
    const turnsAfterHire=game.turn-hire.turn;
    if(turnsAfterHire>=1)hire.workRevealed=true;
    if(turnsAfterHire>=2)hire.personalRevealed=true;
   });
  }
  game.selected=null;game.opsUsed=false;game.opsNote="";
 if(game.turn>=stages.length){
  const goal=game.scenario.success;
  const passed=m.cash>=goal.cash&&m.continuity>=goal.continuity&&m.confidence>=goal.confidence&&m.progress>=goal.progress&&m.risk<=goal.risk;
  const decisionRecords=game.journal.filter(function(entry){return !!entry.scenarioDecision;});
  const reportStatus=passed?"Кризис преодолен устойчиво":"Кризис завершен — цели выполнены не полностью";
  const criteriaCount=[m.cash>=goal.cash,m.continuity>=goal.continuity,m.confidence>=goal.confidence,m.progress>=goal.progress,m.risk<=goal.risk].filter(Boolean).length;
  const reportHtml=buildCrisisDebrief(goal,m,decisionRecords,passed,game.scenario);
  game.journal.push({stage:"ИТОГ",choice:reportStatus,effect:"Выполнено "+criteriaCount+" из 5 критериев устойчивости. Итоговые показатели и разбор причинно-следственных связей приведены ниже.",reportHtml:reportHtml});
  document.getElementById("pageTitle").textContent=passed?"Кризис преодолен":"Итоги кризисного сценария";
  document.getElementById("impactTitle").textContent=passed?"КРИЗИС ПРЕОДОЛЕН":"СЦЕНАРИЙ ЗАВЕРШЕН · ЦЕЛИ НЕ ДОСТИГНУТЫ";
  document.getElementById("impactCopy").textContent=reportStatus+". Выполнено "+criteriaCount+" из 5 критериев. Подробный разбор открыт в журнале решений.";
  game.done=true;
  switchView("journal");
 }
  render();pulseTurnEffects();document.getElementById("forecast").style.display="none";if(!game.done)switchView("decision");
 };
 const originalRender=window.render;
 window.render=function(){originalRender();if(!window.scenarioRuntimeActive||!game.scenario)return;const m=game.scenario.metrics;
document.getElementById("money").textContent=m.cash.toFixed(2).replace(".",",")+" млн ₽";document.getElementById("moneyBig").textContent=m.cash.toFixed(2).replace(".",",")+" млн ₽";document.getElementById("shipped").textContent=Math.round(m.continuity)+" / 100";document.getElementById("trust").textContent=Math.round(m.confidence)+"%";document.getElementById("impl").textContent=Math.round(m.progress)+"%";document.getElementById("late").textContent=Math.round(m.risk)+"%";document.getElementById("goalShip").textContent=Math.round(m.continuity)+"/100";document.getElementById("goalImpl").textContent=Math.round(m.progress)+"%";document.getElementById("goalMoney").textContent=m.cash.toFixed(2).replace(".",",")+" млн";document.getElementById("shipSub").textContent="Кризис: "+scenarios[game.scenario.key].title;document.getElementById("financeText").textContent="Сценарный денежный остаток: "+m.cash.toFixed(2).replace(".",",")+" млн ₽. Финальный критерий устойчивости — не ниже "+game.scenario.success.cash+" млн ₽.";
  const stageNow=scenarios[game.scenario.key].stages[Math.min(game.turn,scenarios[game.scenario.key].stages.length-1)];
  const profileSpecs={
   finance:{nav:"Антикризисный финансовый контроль",heading:"ФИНАНСОВАЯ СТАБИЛИЗАЦИЯ",metrics:[["Платёжная дисциплина","Контроль обязательств и платежного календаря"],["Надёжность критичных поставок","Защита цепочки от финансовых ограничений"],["Контроль затрат","Сокращение затрат без срыва деятельности"]],accent:"#e7b45b",wash:"#302719",secondary:[["Стабильность денежных потоков",Math.max(0,100-Math.round(m.risk))+"%","Обратная шкала критических рисков"],["Доверие к антикризисному плану",Math.round(m.confidence)+"%","Поддержка решений командой"]],financeGoals:[["Денежный резерв не ниже",game.scenario.success.cash.toFixed(2).replace(".",",")+" млн ₽"],["Стабилизация кризиса не ниже",game.scenario.success.progress+"%"],["Критические риски не выше",game.scenario.success.risk+"%"]]},
   supply:{nav:"Устойчивость поставок",heading:"ВОССТАНОВЛЕНИЕ ЦЕПОЧКИ ПОСТАВОК",metrics:[["Квалификация аналога","Техническое подтверждение отечественного компонента"],["Устойчивость цепочки поставок","Резервные источники и подтвержденные сроки"],["Готовность серийного перехода","Подтверждение качества и управляемое внедрение"]],accent:"#61b8e8",wash:"#142b3a",secondary:[["Непрерывность производственной программы",Math.round(m.continuity)+"/100","Условная готовность поддерживать выпуск"],["Риск остановки из-за дефицита",Math.round(m.risk)+"%","Сценарная оценка угрозы остановки"]],financeGoals:[["Непрерывность выпуска не ниже",game.scenario.success.continuity+"/100"],["Квалификация аналога — целевой уровень","75/100"],["Риск остановки не выше",game.scenario.success.risk+"%"]]},
   staff:{nav:"Кадровая и технологическая готовность",heading:"ВОССТАНОВЛЕНИЕ КОМАНДЫ И НАВЫКОВ",metrics:[["Покрытие дефицита навыков","Обучение, наставничество и закрытие вакансий"],["Готовность автоматизации","Проверка технологии на ограниченном пилоте"],["Безопасность технологического перехода","Управляемость изменения и критерии остановки"]],accent:"#57c58a",wash:"#173025",secondary:[["Командная поддержка",Math.round(m.confidence)+"%","Оценка доверия к действиям руководства"],["Непрерывность работы участков",Math.round(m.continuity)+"/100","Условная устойчивость рабочих процессов"]],financeGoals:[["Командная поддержка не ниже",game.scenario.success.confidence+"%"],["Покрытие дефицита навыков — цель","75/100"],["Риск кадрового сбоя не выше",game.scenario.success.risk+"%"]]}
  }[game.scenario.key];
  const profileVals=game.scenario.special||game.scenario.metrics.special||[25,20,15]; const crisisProgress=Math.max(Math.round(m.progress||0),Math.round(game.turn/scenarios[game.scenario.key].stages.length*100)); const completedStages=Math.min(game.turn,scenarios[game.scenario.key].stages.length);
  const crisisVisual={metrics:profileSpecs.metrics,accent:profileSpecs.accent,wash:profileSpecs.wash};
  const ordersNav=document.querySelector('.nav[data-view="orders"] .navtext');if(ordersNav)ordersNav.textContent=profileSpecs.nav;
  const financeRows=document.querySelectorAll("#view-finance .card:nth-child(2) .orderRow");
  const campaignTargets={
 finance:[["Резерв денежных средств",game.scenario.success.cash.toFixed(2).replace(".",",")+" млн ₽","Финальный остаток должен быть не ниже целевого уровня."],["Прогресс антикризисного плана",game.scenario.success.progress+"%","Целевой уровень выполнения программы стабилизации."],["Критические риски",game.scenario.success.risk+"% или ниже","К завершению сценария открытые риски должны быть снижены до порога."]],
 supply:[["Устойчивость выпуска",game.scenario.success.continuity+"/100","Минимальная оценка непрерывности производственной программы."],["Квалификация отечественного аналога","75/100","Целевой уровень технического подтверждения заменяющего компонента."],["Риск остановки",game.scenario.success.risk+"% или ниже","Допустимый остаточный риск дефицита комплектующих."]],
 staff:[["Доверие и поддержка команды",game.scenario.success.confidence+"%","Минимальная поддержка программы кадровых и технологических изменений."],["Покрытие дефицита навыков","75/100","Целевой уровень обучения и закрытия критичных компетенций."],["Риск кадрового сбоя",game.scenario.success.risk+"% или ниже","Допустимый риск остановки из-за нехватки персонала."]]
}[game.scenario.key];
profileSpecs.financeGoals.forEach((g,i)=>{if(financeRows[i]){financeRows[i].children[0].textContent=g[0];financeRows[i].querySelector("strong").textContent=g[1];financeRows[i].setAttribute("title",campaignTargets[i][2]);financeRows[i].children[0].innerHTML=g[0]+" <span class='info' tabindex='0' data-tip='"+campaignTargets[i][2]+"'>i</span>";}});
  const profileDescriptions={
   finance:["Сверка обязательств и платежного календаря","Защита критичных поставок от финансовых ограничений","Сокращение затрат без срыва деятельности"],
   supply:["Техническое подтверждение альтернативного компонента","Резервные источники и подтвержденные сроки","Подтверждение качества и управляемое внедрение"],
   staff:["Обучение, наставничество и закрытие дефицита","Пилотирование технологий и подготовка персонала","Управляемость изменений и безопасный переход"]
  }[game.scenario.key];
  const ordersSection=document.getElementById("view-orders");
  if(ordersSection){
   ordersSection.innerHTML="<div class='gridMain'><div class='card'><div class='cardHead'><h2>"+profileSpecs.heading+"</h2></div><div class='cardBody'><div class='situation' style='border-color:"+profileSpecs.accent+"55;background:linear-gradient(135deg,"+profileSpecs.wash+",#0d1a26)'><div class='tag' style='color:"+profileSpecs.accent+"'>"+(game.done?"ИТОГОВЫЙ СТАТУС":"ТЕКУЩАЯ СИТУАЦИЯ")+" <span class='info' tabindex='0' data-tip='Шкала отражает совокупный прогресс стабилизации по принятым решениям. Счётчик этапов показывает, сколько из пяти решений уже принято.'>i</span></div><h3>"+stageNow.title+"</h3><p>"+stageNow.text+"</p><div style='height:8px;background:#263b4b;border-radius:8px;overflow:hidden;margin:12px 0'><div data-crisis-mainbar='true' style='height:100%;width:"+Math.max(0,Math.min(100,crisisProgress))+"%;background:"+profileSpecs.accent+";transition:width .45s ease;display:block;min-width:0'></div></div><strong style='color:"+profileSpecs.accent+"'>Стабилизация кризиса: "+crisisProgress+"%</strong><span style='float:right;color:#9eb4c5'>Этапов пройдено: "+completedStages+"/"+scenarios[game.scenario.key].stages.length+"</span></div><h3 style='margin:16px 0 8px'>"+(game.scenario.key==="finance"?"Финансовые контуры контроля":game.scenario.key==="supply"?"Показатели цепочки поставок":"Показатели кадровой готовности")+"</h3><div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px'>"+profileSpecs.metrics.map((metric,j)=>{const v=Math.round(profileVals[j]||0);return "<div class='kpi' style='border-color:"+profileSpecs.accent+"55;background:linear-gradient(145deg,"+profileSpecs.wash+",#0d1a26)'><div class='label' style='color:"+profileSpecs.accent+"'>"+metric[0]+" <span class='info' tabindex='0' data-tip='"+metric[1]+"'>i</span></div><div class='value' style='color:"+profileSpecs.accent+"'>"+v+"/100</div><div style='height:6px;border-radius:8px;background:#263b4b;overflow:hidden;margin:8px 0'><div style='height:100%;width:"+v+"%;background:"+profileSpecs.accent+";transition:width .3s'></div></div><div class='sub'>"+profileDescriptions[j]+"</div></div>";}).join("")+"</div><h3 style='margin:16px 0 8px'>Дополнительные показатели ситуации</h3><div style='display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px'>"+profileSpecs.secondary.map(x=>"<div class='kpi'><div class='label'>"+x[0]+" <span class='info' tabindex='0' data-tip='"+x[2]+"'>i</span></div><div class='value' style='color:"+profileSpecs.accent+"'>"+x[1]+"</div><div class='sub'>"+x[2]+"</div></div>").join("")+"</div></div></div><div class='card'><div class='cardHead'><h2>Этапы антикризисной программы</h2><span class='eyebrow'>Хронология решений</span></div><div class='cardBody'>"+scenarios[game.scenario.key].stages.map((st,i)=>"<div class='orderRow' style='border-left:3px solid "+(i<game.turn||game.done?"#57c58a":i===game.turn?profileSpecs.accent:"#294255")+";padding-left:10px'><div><strong>"+st.code+" · "+st.name+"</strong><div class='sub'>"+(i<game.turn||game.done?"Этап пройден":i===game.turn?"Текущий этап":"Ожидает выполнения")+"</div></div><strong style='color:"+(i<game.turn||game.done?"#57c58a":i===game.turn?profileSpecs.accent:"#91a6b8")+"'>"+(i<game.turn||game.done?"✓":i===game.turn?"●":"○")+"</strong></div>").join("")+"</div></div></div>";
  }

  const crisisNames={finance:"ФИНАНСОВЫЙ КРИЗИС",supply:"КРИЗИС СНАБЖЕНИЯ",staff:"КАДРОВЫЙ КРИЗИС"};
  const crisisTurnPill=document.getElementById("turnPill");if(crisisTurnPill)crisisTurnPill.textContent=game.done?"КРИЗИС ЗАВЕРШЕН":"ХОД "+Math.min(game.turn+1,5)+" / 5 · "+stageNow.code+" — "+stageNow.name.toUpperCase();
  const topTracks=document.getElementById("crisisProfileKpis");if(topTracks)topTracks.remove();
 };
  // Final safety layer: keep scenario progress gauges and turn pill synchronized even if an earlier render hook fails.
  const crisisRenderBase=window.render;
  window.render=function(){
    try{crisisRenderBase();}catch(err){console.error("Crisis dashboard render recovered:",err);}
    if(!window.scenarioRuntimeActive||!game.scenario)return;
    const count=(scenarios[game.scenario.key]&&scenarios[game.scenario.key].stages.length)||5;
    const stageNow=scenarios[game.scenario.key].stages[Math.min(game.turn,count-1)];
    const pill=document.getElementById("turnPill");
    if(pill)pill.textContent=game.done?"КРИЗИС ЗАВЕРШЕН":"ХОД "+Math.min(game.turn+1,count)+" / "+count+" · "+stageNow.code+" — "+stageNow.name.toUpperCase();
    const vals=game.scenario.special||game.scenario.metrics.special||[25,20,15];
    const cards=document.querySelectorAll("#view-orders .gridMain .card:first-child .cardBody > div:nth-of-type(2) .kpi");
    cards.forEach((card,j)=>{if(j>=vals.length)return;const v=Math.max(0,Math.min(100,Math.round(Number(vals[j])||0)));const value=card.querySelector(".value");if(value)value.textContent=v+"/100";const bar=card.querySelector("div[style*='width:']");if(bar)bar.style.width=v+"%";});
  };
  const crisisConfirmBase=window.confirmDecision;
  window.confirmDecision=function(){
    if(!window.scenarioRuntimeActive||!game.scenario)return crisisConfirmBase();
    const beforeTurn=game.turn,beforeSelected=game.selected,beforeVals=[...(game.scenario.special||[25,20,35])],key=game.scenario.key;
    const gainRows={finance:[[12,4,-10],[10,8,-8],[8,6,-12],[10,4,-6],[12,10,-8]],supply:[[10,8,-10],[12,8,-8],[14,10,-12],[12,14,-8],[10,12,-10]],staff:[[12,8,-10],[10,12,-8],[12,14,-10],[12,8,-12],[14,12,-10]]};
    const baseVals={finance:[45,45,45],supply:[25,20,15],staff:[25,20,35]}[key]||[25,20,35];
    crisisConfirmBase();
    if(game.turn>beforeTurn&&game.scenario){
      const after=[...(game.scenario.special||beforeVals)];
      if(after.every((v,j)=>v===beforeVals[j])){
        const row=gainRows[key][Math.min(beforeTurn,4)]||[0,0,0];
        const delta=row.map(v=>beforeSelected===0?v:beforeSelected===1?Math.round(v*.65):Math.round(-v*.8));
        game.scenario.special=beforeVals.map((v,j)=>Math.max(0,Math.min(100,v+delta[j])));
        game.scenario.metrics.special=[...game.scenario.special];
      }
      window.render();
    }
  };
  // Final authoritative scenario UI sync (operate on visible crisis view, regardless of tab id).
  const finalCrisisRenderBase=window.render;
  window.render=function(){
    finalCrisisRenderBase();
    if(!window.scenarioRuntimeActive||!game.scenario)return;
    const cfg=scenarios[game.scenario.key],m=game.scenario.metrics,n=cfg.stages.length;
    const done=Math.max(0,Math.min(game.turn,n));
    const pct=Math.max(0,Math.min(100,Math.round(Math.max(Number(m.progress)||0,done/n*100))));
    const stageNow=cfg.stages[Math.min(done,n-1)];
    const pill=document.getElementById("turnPill");
    if(pill)pill.textContent=game.done?"КРИЗИС ЗАВЕРШЕН":"ХОД "+Math.min(done+1,n)+" / "+n+" · "+stageNow.code+" — "+stageNow.name.toUpperCase();

    // Explicitly override the generic factory metric (whose denominator was the old order count).
    const stability=document.getElementById("shipped");
    if(stability)stability.textContent=Math.round(m.continuity)+" / 100";
    const goalStability=document.getElementById("goalShip");
    if(goalStability)goalStability.textContent=Math.round(m.continuity)+" / 100";

    const ordersRoot=document.getElementById("view-orders");
    const situation=ordersRoot?ordersRoot.querySelector(".situation"):null;
    if(situation){
      const bar=situation.querySelector("[data-crisis-mainbar='true']");
      if(bar){bar.style.width=pct+"%";bar.style.transition="width .45s ease";bar.style.minWidth=pct>0?"2px":"0";}
      const label=[...situation.querySelectorAll("strong")].find(el=>el.textContent.includes("Стабилизация кризиса"));
      if(label)label.textContent="Стабилизация кризиса: "+pct+"%";
      const passed=[...situation.querySelectorAll("span")].find(el=>el.textContent.includes("Этапов пройдено"));
      if(passed)passed.textContent="Этапов пройдено: "+done+"/"+n;
    }

    // Explicitly refresh the decision journal in crisis mode from the authoritative game.journal array.
    const journalRoot=document.getElementById("journal");
    if(journalRoot){journalRoot.innerHTML=game.journal.length?game.journal.map(function(entry,i){return "<div class='journalItem'><strong>Ход "+(entry.stage==="ИТОГ"?"ИТОГ":i+1)+" · "+entry.stage+"</strong><small>"+entry.choice+"</small><div>"+entry.effect+"</div>"+(entry.reportHtml||"")+"</div>";}).join(""):"<p style='color:var(--muted)'>Здесь появятся принятые решения и их последствия.</p>";}

    // Find the timeline by its own heading, not a brittle nth-child/tab-specific selector.
    const timeline=[...document.querySelectorAll(".card")].find(card=>card.querySelector(".cardHead h2")?.textContent.trim()==="Этапы антикризисной программы");
    if(timeline){
      const rows=[...timeline.querySelectorAll(".cardBody .orderRow")];
      cfg.stages.forEach((st,i)=>{
        const row=rows[i];if(!row)return;
        const passed=i<done,active=!game.done&&i===done;
        const sub=row.querySelector(".sub");if(sub)sub.textContent=passed?"Этап пройден":active?"Текущий этап":"Ожидает выполнения";
        const accent=game.scenario.key==="finance"?"#e7b45b":game.scenario.key==="supply"?"#61b8e8":"#57c58a";
        row.style.borderLeft="3px solid "+(passed?"#57c58a":active?accent:"#294255");
        const marker=row.querySelectorAll("strong")[1];
        if(marker){marker.textContent=passed?"✓":active?"●":"○";marker.style.color=passed?"#57c58a":active?accent:"#91a6b8";}
      });
    }

    // Update campaign goals by locating the campaign-goals card, and keep values meaningful.
    const goalsCard=[...document.querySelectorAll(".card")].find(card=>card.querySelector(".cardHead h2")?.textContent.trim()==="Цели кампании");
    const goalRows=goalsCard?[...goalsCard.querySelectorAll(".orderRow")]:[];
    const goalData={
      finance:[["Минимальный денежный резерв",cfg.success.cash.toFixed(2).replace(".",",")+" млн ₽"],["Прогресс финансового плана",pct+"% / "+cfg.success.progress+"%"],["Допустимый уровень критических рисков",cfg.success.risk+"% максимум"]],
      supply:[["Целевая устойчивость выпуска",cfg.success.continuity+" / 100"],["Квалификация аналога", "75 / 100"],["Допустимый риск остановки",cfg.success.risk+"% максимум"]],
      staff:[["Целевой уровень поддержки команды",cfg.success.confidence+"%"],["Покрытие дефицита навыков","75 / 100"],["Допустимый риск кадрового сбоя",cfg.success.risk+"% максимум"]]
    }[game.scenario.key];
    goalRows.forEach((row,i)=>{if(!goalData[i])return;const label=row.querySelector("div");const value=row.querySelector("strong");if(label)label.childNodes[0].textContent=goalData[i][0]+" ";if(value)value.textContent=goalData[i][1];});
  };
  // Tooltip behavior for dynamically inserted info icons: show a text bubble on hover/focus/click.
  (function(){
    if(window.__crisisDynamicTipsBound)return;window.__crisisDynamicTipsBound=true;
    let tip=null,timer=null;
    const close=()=>{clearTimeout(timer);if(tip){tip.remove();tip=null;}};
    const show=el=>{
      clearTimeout(timer);if(tip)tip.remove();
      const content=el.getAttribute("data-tip");if(!content)return;
      tip=document.createElement("div");tip.className="metricTip";tip.textContent=content;
      Object.assign(tip.style,{position:"fixed",zIndex:"99999",maxWidth:"300px",padding:"10px 12px",background:"#142b3b",border:"1px solid #4d7895",borderRadius:"8px",color:"#e5eff7",fontSize:"12px",lineHeight:"1.45",boxShadow:"0 8px 24px #0008",whiteSpace:"normal"});
      document.body.appendChild(tip);
      const r=el.getBoundingClientRect(),b=tip.getBoundingClientRect();
      tip.style.left=Math.max(8,Math.min(r.left,innerWidth-b.width-8))+"px";
      tip.style.top=(r.bottom+b.height+8<innerHeight?r.bottom+8:Math.max(8,r.top-b.height-8))+"px";
      tip.onmouseenter=()=>clearTimeout(timer);tip.onmouseleave=()=>timer=setTimeout(close,180);
    };
    document.addEventListener("mouseover",e=>{const el=e.target.closest?.(".info[data-tip]");if(el)show(el);});
    document.addEventListener("mouseout",e=>{const el=e.target.closest?.(".info[data-tip]");if(el&&!el.contains(e.relatedTarget))timer=setTimeout(close,180);});
    document.addEventListener("focusin",e=>{const el=e.target.closest?.(".info[data-tip]");if(el)show(el);});
    document.addEventListener("focusout",e=>{if(e.target.closest?.(".info[data-tip]"))timer=setTimeout(close,180);});
    document.addEventListener("click",e=>{const el=e.target.closest?.(".info[data-tip]");if(el){e.preventDefault();show(el);}});
    window.addEventListener("resize",close);
  })();
})();
