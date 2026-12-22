# Северный привод — журнал проекта

## Принципы разработки (согласовано 2026-12-22)
- Сценарии, проблемы и варианты решений должны быть правдоподобны для реального промышленного предприятия; у каждого решения есть цена, сроки, риски, ограничения и последствия.
- Не добавлять произвольные цифры и функции технологиям без обоснования. Реальные ИИ-системы/технологии — с проверяемыми названиями, реальными возможностями и ограничениями.
- Внедрять изменения небольшими изолированными шагами; до правки изучать текущий код и зависимости.
- После каждого логически завершенного изменения проверять сборку и затронутые механики. Сохранять возможность отката.
- Анимации отложены до стабилизации механик. Обучение временно отключается, но позже будет разработано заново.

## Согласованные концептуальные изменения

### Выбор сценария при входе
Игрок при входе выбирает ровно один из трех самостоятельных сценариев. Карточка выбора содержит понятное описание кризиса и задачи. Не выбранные сценарии не активируются и не влияют на текущую партию.

1. **«Завод на грани» — финансовый кризис:** сокращение финансирования, дефицит ликвидности, обязательства перед поставщиками, риск остановки производства.
2. **«Поставщик ушел» — импортозамещение:** прекращение поставок иностранного компонента, оценка запасов, поиск российского аналога, техническая квалификация, проверка качества и переход.
3. **«Людей не хватает» — кадровый кризис и автоматизация:** дефицит рабочих, нагрузка/сверхурочные, найм и обучение, перераспределение, роботизация и реальные ИИ-технологии.

Для каждого сценария отдельно проектируются этапы, решения, ходы, последствия и критерии успеха/частичного успеха/неустойчивого восстановления/провала. Сценарии не объединяются в последовательную кампанию.

### Совет директоров
Игрок — генеральный директор; команда состоит из шести руководителей:
- Финансовый директор
- Директор по производству
- Директор по персоналу
- Директор по снабжению и логистике
- Технический директор
- Директор по цифровизации и автоматизации

У каждого персонажа предполагаются индивидуальная фотография, личностный и рабочий характер, сильные/слабые стороны, профессиональная зона, стиль решений и динамика отношения к игроку. Директоров можно увольнять. Для каждой должности планируется по пять резервных персонажей (30 резервных + 6 основных = 36), у резервных — фото и краткое начальное описание, которое раскрывается через взаимодействия.

### Кризисные решения
Решения не должны быть игровыми абстракциями вроде «повысить эффективность». Формулировки должны походить на реальные действия руководителей: изменить график платежей с поставщиками, квалифицировать аналог, согласовать пробную партию, обучить сотрудников, пересмотреть производственную программу и т. п. Должны быть компромиссы между финансами, производством, качеством, сроками, оборудованием и людьми.

## Технический аудит — начальная фиксация
- Репозиторий: `262cyw8t2m-cell/seveseverny-privod-site`, ветка `main`.
- React/Vite shell (`src/main.jsx`) отображает основную игру через iframe `public/legacy-game.html`.
- Основная игровая логика и интерфейс сейчас находятся в крупном монолитном `public/legacy-game.html` (HTML/CSS/JS вместе, в том числе встроенные изображения).
- Текущая игра содержит фиксированную 8-ходовую кампанию с этапами S0–S7, старой системой заказов и KPI (отгрузка 26, резерв 2 млн ₽, внедрение 70%), тактические меры, состояние цехов, журнал, диалоги директоров.
- Сейчас в данных директоров 4 персонажа, и механика общего совещания указывает на всех четырех.
- В файле подключен Intro.js (CDN), функции `startWelcomeTour`, `startTurnTour`, `startTabTour`, `startIntroTour`, `showWelcomeScreen`; `showWelcomeScreen()` вызывается автоматически после `render()`, кнопка welcome вызывает `startWelcomeTour()`. Обучение и welcome flow переплетены с основной разметкой и скриптами. Удалять нужно с точным отключением вызовов и связанных стартовых экранов, не вырезая без разбора CSS/скрипты, которые могут использоваться остальным UI.
- Welcome-экран описывает старую кампанию (8 ходов, 6 млн ₽, команда) и сейчас является непосредственным барьером входа. Нужно заменить его выбором сценария, не показывать устаревшие KPI до выбора сценария.
- Текущая навигация содержит «Заказы и ресурсы», «Финансы», «Журнал решений» и четыре карточки директоров; групповое совещание явно адресуется четырём руководителям. Это точки будущего изменения, не исправлены в рамках аудита.
- Текущая игровая логика содержит глобальные `stages`, `sceneBeats`, `impactBeats`, `leaders`, `game` и функции `render`, `confirmDecision`, `effectFinal`, `selectDirector`, `startGroupMeeting`, `sendBoardMessage`. Прямая подмена этих структур пока рискованна, так как механики и UI связаны одним скриптом.
- Последняя подтвержденная успешная сборка GitHub Actions до этого аудита: run #6, commit `8a762106fe3a4aba725dcecc073b09b38ba063d5` (build и deploy success).

## Следующие технические шаги
1. Продолжить полный аудит стартового экрана, логики кампании, директора/совещаний, local/session state, сохранения и точек запуска Intro.js.
2. Сначала подготовить изолированный слой выбора сценария/данных сценариев, не менять текущую производственную механику без необходимости.
3. Отдельно отключить tutorial flow, проверить запуск и навигацию.
4. Затем постепенно подключать выбранный сценарий и адаптировать показатели/решения; директоров внедрять отдельным шагом.
5. После каждого шага запускать GitHub Actions build/deploy и проверять, что сайт открывается.

## Журнал изменений
- 2026-12-22: Создан этот файл как durable record согласованных требований и технической отправной точки. Игровые механики пока не изменялись.
- 2026-12-22: Проведён дополнительный обзор старта игры, Intro.js/welcome flow, стартовых KPI, навигации и функций основной кампании. Выявлено, что обучающий тур запускается из welcome-экрана после нажатия «Начать управление»; welcome экран сейчас является обязательным входным барьером. Код механик пока не менялся.
- 2026-12-22: Просмотрена концовка основного скрипта. После `render()` автоматически вызывается `showWelcomeScreen()` через таймер; click на `welcomeStart` снимает экран, открывает обзор и запускает `startWelcomeTour()`. Также присутствует `startTabTour` и `startTurnTour`. Поиск по текущему HTML не обнаружил использования `localStorage` или `sessionStorage` — состояние текущей партии, вероятно, существует только в памяти JavaScript и сбрасывается при перезагрузке. Перед вводом scenario select требуется отдельно определить поведение нового старта/перезагрузки.

## Implementation update — 2026-12-22
- Added a standalone scenario-selection start screen in `public/legacy-game.html` with three scenario cards (financial crisis, supplier/import substitution, staffing & AI crisis), brief realistic descriptions, selection state/highlight and an explicit Enter current prototype button.
- Selected scenario key is exposed as `window.activeScenarioKey` (`finance`, `supply`, `staff`) on entry. This is currently UI/state plumbing only; existing legacy 8-turn campaign remains the active gameplay until each crisis mechanics is implemented. The selector explicitly communicates this to avoid representing unfinished scenario logic as complete.
- Disabled tutorial entry points (`startWelcomeTour`, `startTurnTour`, `startTabTour`) by making them safe no-ops; selector replaces old welcome/tutorial gateway. This is an interim implementation; verify build/deploy and browser behavior before further changes.
- Commit: `a36de22f44fd4fc7d0f2a248c8d43702f3e39ccf`.
- Next: run CI build/deploy; test selector rendering, selecting each card, entering prototype, and verify tabs remain accessible. Then plan modular scenario runtime before changing current stage/decision data.


- 2026-12-22: User screenshot showed legacy tutorial overlay despite successful prior deployment. Root-cause investigation found React shell `src/main.jsx` iframe used absolute `/legacy-game.html`, which is not reliably resolved under GitHub Pages project subpath; potential stale cache also considered. Updated iframe to `${import.meta.env.BASE_URL}legacy-game.html?v=scenario-select-1` for Pages-aware path and cache-busting. Commit `290f5adf4df0edbb0ac1afd1406f61c5b8ab2666`. Need confirm Actions deploy success and user browser shows selector.


## Crisis scenario runtime — first mechanics integration (2026-12-22)
- Added `public/scenario-runtime.js` as a separated classic-script runtime, containing 3 standalone scenario definitions: finance, supply/import substitution, and staffing/automation. Each has 5 staged decision rounds, 3 options per round, scenario-specific initial metrics, quantified per-choice impacts, and final thresholds for sustainable crisis resolution.
- Connected scenario selector's Enter button in root `index.html` to `window.startScenarioRuntime(selected)` and included the external runtime script with a cache-busting version. Updated selector copy so it no longer claims mechanics are not yet active.
- Runtime wraps current `confirmDecision` and `render`, leaving original campaign path available when scenario runtime is inactive. Scenario campaign uses independent cash, continuity, confidence, crisis-progress, and risk metrics; updates journal and consequence text each decision; final state checks metric thresholds.
- Staff scenario references real named solutions ABB Robotics, Siemens Industrial Copilot, with separate stated applications and limitations in scenario option text; these are decision candidates, not claimed already installed at factory.
- Commits: runtime `bbb8a0a2309dcdd70fbbb668951e5c76fff32927`; connect selector `151fcae51baf805c7e0cc576e369294a2d2ee8e3`; selector copy `42cbd760b294076eb00c9beb3c27e764a14af5f0`.
- Important verification limitation: GitHub Actions Vite build may not syntax-validate this static JS asset. Need inspect deploy run, and next run browser/manual checks; avoid stating fully tested until each scenario selection and decision is tested in browser. Existing legacy 8-turn campaign remains fallback if runtime isn't invoked.
