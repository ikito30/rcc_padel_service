'use strict';

(() => {
    const sections = [{"id": 1, "title": "Первое обращение и запись", "max": 12, "criteria": [[1, "Доступность телефонного контакта", "На звонок ответили без длительного ожидания. При пропущенном звонке перезвонили. Фиксируем фактическое время ожидания."], [2, "Доброжелательность и культура общения", "Администратор поприветствовал клиента, назвал организацию, общался вежливо, спокойным и заинтересованным тоном, не перебивал и не торопил."], [3, "Выявление потребностей", "Уточнил опыт игры в падел, цель посещения, количество участников, пожелания и ожидания клиента."], [4, "Персональная рекомендация", "Предложил подходящий формат первого занятия с учётом полученной информации, объяснил, почему рекомендует именно этот вариант."], [5, "Экспертность консультации", "Уверенно и понятно ответил на вопросы об услугах, тренерах и оборудовании. Назвал полную стоимость посещения, не предоставлял противоречивой информации."], [6, "Организация записи", "Согласовал удобное время, подтвердил условия записи, объяснил, что взять с собой, как добраться и за сколько времени необходимо приехать."]]}, {"id": 2, "title": "До посещения", "max": 6, "criteria": [[7, "Напоминание о визите", "Накануне получен звонок или сообщение с корректной информацией о предстоящем посещении."], [8, "Оперативность ответа в мессенджере", "На дополнительный вопрос клиента ответили в течение 30 минут."], [9, "Качество письменной коммуникации", "Ответ доброжелательный, понятный и полный. Клиенту не потребовалось повторно задавать тот же вопрос."]]}, {"id": 3, "title": "Встреча и сопровождение", "max": 12, "criteria": [[10, "Внешний вид администратора", "Опрятный внешний вид, чистая фирменная одежда и обувь, наличие бейджа."], [11, "Встреча клиента", "Администратор обратил внимание на клиента, встал при его приближении к стойке, установил зрительный контакт, доброжелательно поприветствовал."], [12, "Соблюдение договорённостей", "Запись найдена, формат занятия, время, тренер и согласованные условия соответствуют предварительным договорённостям. Клиенту не пришлось повторно объяснять детали записи."], [13, "Знакомство с ареной", "Администратор самостоятельно предложил экскурсию. При согласии клиента показал необходимые зоны, рассказал об услугах и возможностях арены."], [14, "Внимание и инициативность", "Администратор учёл, что клиент пришёл впервые, объяснил порядок дальнейших действий, предложил необходимую помощь, не дожидаясь повторных обращений."], [15, "Согласованность действий сотрудников", "Администратор организовал передачу клиента тренеру. Клиент понимал, где и с кем состоится занятие, не был вынужден самостоятельно искать тренера или устранять несогласованность действий сотрудников."]]}, {"id": 4, "title": "Комфорт и состояние пространства", "max": 8, "criteria": [[16, "Доступность и навигация", "Вход легко найти, указатели понятны, клиент может ориентироваться на арене без лишних затруднений."], [17, "Состояние общих зон", "Холл, рецепция и зоны ожидания чистые и аккуратные. Освещение, температура и музыка комфортны."], [18, "Состояние раздевалок и санитарных зон", "Чистота, отсутствие неприятных запахов, исправность оборудования, наличие полотенец, мыла и других необходимых принадлежностей."], [19, "Готовность к игре", "Корт чистый и подготовленный, предоставленные ракетки и мячи в надлежащем состоянии, доступна питьевая вода."]]}, {"id": 5, "title": "Первая тренировка", "max": 12, "criteria": [[20, "Соблюдение времени", "Тренер готов к занятию, тренировка начинается в согласованное время."], [21, "Установление контакта", "Тренер доброжелательно поприветствовал клиента, представился, проявил заинтересованность, общался уважительно, без фамильярности."], [22, "Индивидуальный подход", "Уточнил спортивный опыт, цели, ожидания, физическую подготовку и значимые ограничения клиента. Учёл полученную информацию при проведении занятия."], [23, "Организация и понятность обучения", "Объяснил основные правила игры и требования безопасности. Использовал понятный новичку язык, подбирал упражнения в соответствии с уровнем подготовки клиента."], [24, "Внимание и поддержка", "Наблюдал за действиями клиента, не отвлекался на посторонние дела, конструктивно корректировал ошибки, поддерживал при затруднениях, отмечал успехи."], [25, "Завершение тренировки", "Подвёл итоги занятия, объяснил, чему удалось научиться, обозначил направления дальнейшего развития и рекомендовал подходящий формат продолжения занятий."]]}, {"id": 6, "title": "Завершение визита", "max": 10, "criteria": [[26, "Сбор обратной связи", "Администратор самостоятельно поинтересовался, как прошла тренировка или игра, внимательно выслушал ответ, при необходимости задал уточняющий вопрос."], [27, "Реакция на замечания и запросы", "При возникновении вопросов или замечаний выслушал клиента, не спорил и не оправдывался, предложил решение или обозначил дальнейшие действия."], [28, "Предложение следующего визита", "Самостоятельно предложил записаться на следующую тренировку или игру, учёл интересы клиента, не оказывал давления при отказе."], [29, "Организация расчёта", "Оплата прошла без лишнего ожидания и затруднений. Итоговая стоимость соответствует согласованным условиям, выдан чек. Оценивается независимо от момента оплаты."], [30, "Прощание", "Администратор обратил внимание на уходящего клиента, доброжелательно попрощался, завершил контакт на позитивной ноте."]]}];
    const criteria = [{"n": 1, "title": "Доступность телефонного контакта", "desc": "На звонок ответили без длительного ожидания. При пропущенном звонке перезвонили. Фиксируем фактическое время ожидания.", "section": 1}, {"n": 2, "title": "Доброжелательность и культура общения", "desc": "Администратор поприветствовал клиента, назвал организацию, общался вежливо, спокойным и заинтересованным тоном, не перебивал и не торопил.", "section": 1}, {"n": 3, "title": "Выявление потребностей", "desc": "Уточнил опыт игры в падел, цель посещения, количество участников, пожелания и ожидания клиента.", "section": 1}, {"n": 4, "title": "Персональная рекомендация", "desc": "Предложил подходящий формат первого занятия с учётом полученной информации, объяснил, почему рекомендует именно этот вариант.", "section": 1}, {"n": 5, "title": "Экспертность консультации", "desc": "Уверенно и понятно ответил на вопросы об услугах, тренерах и оборудовании. Назвал полную стоимость посещения, не предоставлял противоречивой информации.", "section": 1}, {"n": 6, "title": "Организация записи", "desc": "Согласовал удобное время, подтвердил условия записи, объяснил, что взять с собой, как добраться и за сколько времени необходимо приехать.", "section": 1}, {"n": 7, "title": "Напоминание о визите", "desc": "Накануне получен звонок или сообщение с корректной информацией о предстоящем посещении.", "section": 2}, {"n": 8, "title": "Оперативность ответа в мессенджере", "desc": "На дополнительный вопрос клиента ответили в течение 30 минут.", "section": 2}, {"n": 9, "title": "Качество письменной коммуникации", "desc": "Ответ доброжелательный, понятный и полный. Клиенту не потребовалось повторно задавать тот же вопрос.", "section": 2}, {"n": 10, "title": "Внешний вид администратора", "desc": "Опрятный внешний вид, чистая фирменная одежда и обувь, наличие бейджа.", "section": 3}, {"n": 11, "title": "Встреча клиента", "desc": "Администратор обратил внимание на клиента, встал при его приближении к стойке, установил зрительный контакт, доброжелательно поприветствовал.", "section": 3}, {"n": 12, "title": "Соблюдение договорённостей", "desc": "Запись найдена, формат занятия, время, тренер и согласованные условия соответствуют предварительным договорённостям. Клиенту не пришлось повторно объяснять детали записи.", "section": 3}, {"n": 13, "title": "Знакомство с ареной", "desc": "Администратор самостоятельно предложил экскурсию. При согласии клиента показал необходимые зоны, рассказал об услугах и возможностях арены.", "section": 3}, {"n": 14, "title": "Внимание и инициативность", "desc": "Администратор учёл, что клиент пришёл впервые, объяснил порядок дальнейших действий, предложил необходимую помощь, не дожидаясь повторных обращений.", "section": 3}, {"n": 15, "title": "Согласованность действий сотрудников", "desc": "Администратор организовал передачу клиента тренеру. Клиент понимал, где и с кем состоится занятие, не был вынужден самостоятельно искать тренера или устранять несогласованность действий сотрудников.", "section": 3}, {"n": 16, "title": "Доступность и навигация", "desc": "Вход легко найти, указатели понятны, клиент может ориентироваться на арене без лишних затруднений.", "section": 4}, {"n": 17, "title": "Состояние общих зон", "desc": "Холл, рецепция и зоны ожидания чистые и аккуратные. Освещение, температура и музыка комфортны.", "section": 4}, {"n": 18, "title": "Состояние раздевалок и санитарных зон", "desc": "Чистота, отсутствие неприятных запахов, исправность оборудования, наличие полотенец, мыла и других необходимых принадлежностей.", "section": 4}, {"n": 19, "title": "Готовность к игре", "desc": "Корт чистый и подготовленный, предоставленные ракетки и мячи в надлежащем состоянии, доступна питьевая вода.", "section": 4}, {"n": 20, "title": "Соблюдение времени", "desc": "Тренер готов к занятию, тренировка начинается в согласованное время.", "section": 5}, {"n": 21, "title": "Установление контакта", "desc": "Тренер доброжелательно поприветствовал клиента, представился, проявил заинтересованность, общался уважительно, без фамильярности.", "section": 5}, {"n": 22, "title": "Индивидуальный подход", "desc": "Уточнил спортивный опыт, цели, ожидания, физическую подготовку и значимые ограничения клиента. Учёл полученную информацию при проведении занятия.", "section": 5}, {"n": 23, "title": "Организация и понятность обучения", "desc": "Объяснил основные правила игры и требования безопасности. Использовал понятный новичку язык, подбирал упражнения в соответствии с уровнем подготовки клиента.", "section": 5}, {"n": 24, "title": "Внимание и поддержка", "desc": "Наблюдал за действиями клиента, не отвлекался на посторонние дела, конструктивно корректировал ошибки, поддерживал при затруднениях, отмечал успехи.", "section": 5}, {"n": 25, "title": "Завершение тренировки", "desc": "Подвёл итоги занятия, объяснил, чему удалось научиться, обозначил направления дальнейшего развития и рекомендовал подходящий формат продолжения занятий.", "section": 5}, {"n": 26, "title": "Сбор обратной связи", "desc": "Администратор самостоятельно поинтересовался, как прошла тренировка или игра, внимательно выслушал ответ, при необходимости задал уточняющий вопрос.", "section": 6}, {"n": 27, "title": "Реакция на замечания и запросы", "desc": "При возникновении вопросов или замечаний выслушал клиента, не спорил и не оправдывался, предложил решение или обозначил дальнейшие действия.", "section": 6}, {"n": 28, "title": "Предложение следующего визита", "desc": "Самостоятельно предложил записаться на следующую тренировку или игру, учёл интересы клиента, не оказывал давления при отказе.", "section": 6}, {"n": 29, "title": "Организация расчёта", "desc": "Оплата прошла без лишнего ожидания и затруднений. Итоговая стоимость соответствует согласованным условиям, выдан чек. Оценивается независимо от момента оплаты.", "section": 6}, {"n": 30, "title": "Прощание", "desc": "Администратор обратил внимание на уходящего клиента, доброжелательно попрощался, завершил контакт на позитивной ноте.", "section": 6}];

    const form = document.getElementById('surveyForm');
    const sectionsContainer = document.getElementById('sectionsContainer');
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    const stageProgress = document.getElementById('stageProgress');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicator = document.getElementById('pageIndicator');
    const impressionPage = document.getElementById('impressionPage');
    const formMessage = document.getElementById('formMessage');
    const resultsSection = document.getElementById('resultsSection');
    const toast = document.getElementById('toast');
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    const retakeBtn = document.getElementById('retakeBtn');
    const callDate = document.getElementById('callDate');
    const visitDate = document.getElementById('visitDate');
    const visitTime = document.getElementById('visitTime');
    let lastResult = null;
    let currentPage = 0;
    const totalPages = sections.length + 1;

    function showToast(message, type='success') {
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    function getSelectedValue(qn) {
        const el = form.querySelector(`input[name="q${qn}"]:checked`);
        return el ? el.value : null;
    }

    function getAnsweredCount() {
        return criteria.reduce((sum,c) => sum + (getSelectedValue(c.n) !== null ? 1 : 0), 0);
    }

    function sectionById(id) { return sections.find(s => s.id === id); }
    function sectionHasPartial(id) { return criteria.filter(c => c.section === id).some(c => getSelectedValue(c.n) === '1'); }

    function createScoreCell(c, value, labelText) {
        const td = document.createElement('td');
        td.className = 'score-cell';
        const label = document.createElement('label');
        label.className = 'score-choice';
        label.setAttribute('aria-label', `${c.title}: ${labelText}`);
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `q${c.n}`;
        input.value = value;
        input.id = `q${c.n}_${value}`;
        const mobileLabel = document.createElement('span');
        mobileLabel.className = 'score-mobile-label';
        mobileLabel.textContent = value === 'NP' ? 'Н/П' : value;
        const box = document.createElement('span');
        box.className = 'score-box';
        label.append(mobileLabel, input, box);
        td.appendChild(label);
        return td;
    }

    function renderSections() {
        sections.forEach(sec => {
            const block = document.createElement('section');
            block.className = 'section-block section-page';
            block.dataset.page = String(sec.id - 1);
            const title = document.createElement('h2');
            title.className = 'section-title';
            title.textContent = `${sec.id}. ${sec.title}`;

            const wrap = document.createElement('div');
            wrap.className = 'assessment-table-wrap';
            const table = document.createElement('table');
            table.className = 'assessment-table';
            const colgroup = document.createElement('colgroup');
            const mainCol = document.createElement('col'); mainCol.className='criteria-col'; colgroup.appendChild(mainCol);
            for (let i=0;i<4;i++) { const col=document.createElement('col'); col.className='score-col'; colgroup.appendChild(col); }

            const thead = document.createElement('thead');
            const hr = document.createElement('tr');
            ['Критерий оценки','2','1','0','Н/П'].forEach(text => { const th=document.createElement('th'); th.textContent=text; hr.appendChild(th); });
            thead.appendChild(hr);
            const tbody = document.createElement('tbody');

            criteria.filter(c => c.section === sec.id).forEach(c => {
                const tr = document.createElement('tr');
                tr.className = 'criteria-row';
                tr.dataset.qid = String(c.n);
                const td = document.createElement('td');
                td.className = 'criteria-cell';
                const ct = document.createElement('div'); ct.className='criteria-title'; ct.textContent=`${c.n}. ${c.title}`;
                const cd = document.createElement('div'); cd.className='criteria-desc'; cd.textContent=c.desc;
                td.append(ct,cd); tr.appendChild(td);
                tr.appendChild(createScoreCell(c,'2','2 — соответствует описанию'));
                tr.appendChild(createScoreCell(c,'1','1 — соответствует частично'));
                tr.appendChild(createScoreCell(c,'0','0 — не соответствует'));
                tr.appendChild(createScoreCell(c,'NP','Н/П — не было возможности оценить'));
                tbody.appendChild(tr);
            });

            table.append(colgroup, thead, tbody); wrap.appendChild(table);

            const summary = document.createElement('div'); summary.className='section-summary';
            const total = document.createElement('span'); total.id=`sectionTotal${sec.id}`;
            total.innerHTML=`Итого: <strong>0</strong> баллов из <strong>${sec.max}</strong> возможных`;
            const max = document.createElement('span'); max.textContent=`макс. ${sec.max}`;
            summary.append(total,max);

            const comment = document.createElement('div'); comment.className='section-comment';
            const cl = document.createElement('label'); cl.textContent='Комментарии и факты';
            const ta = document.createElement('textarea'); ta.id=`sectionComment${sec.id}`;
            const hint = document.createElement('div'); hint.className='comment-hint'; hint.textContent='При оценке «1 — соответствует частично» укажите конкретное отклонение.';
            cl.appendChild(ta); comment.append(cl,hint);

            block.append(title,wrap,summary,comment);
            sectionsContainer.appendChild(block);
        });
    }

    function updateSectionSummaries() {
        sections.forEach(sec => {
            let obtained=0, possible=sec.max;
            criteria.filter(c => c.section === sec.id).forEach(c => {
                const v=getSelectedValue(c.n);
                if (v === 'NP') possible -= 2;
                else if (v !== null) obtained += Number(v);
            });
            const el=document.getElementById(`sectionTotal${sec.id}`);
            if (el) el.innerHTML=`Итого: <strong>${obtained}</strong> баллов из <strong>${possible}</strong> возможных`;
        });
    }

    function updateProgress() {
        const count=getAnsweredCount();
        progressText.textContent=`${count} из 30`;
        progressFill.style.width=`${count/30*100}%`;
        criteria.forEach(c => {
            const row=document.querySelector(`[data-qid="${c.n}"]`);
            if (row && getSelectedValue(c.n)!==null) row.classList.remove('missing');
        });
        updateSectionSummaries();
        updateWizardHeader();
    }

    function updateWizardHeader() {
        if (currentPage < sections.length) {
            const sec=sections[currentPage];
            stageProgress.textContent=`${sec.id}. ${sec.title}`;
            pageIndicator.textContent=`Этап ${currentPage+1} из ${totalPages}`;
            nextBtn.textContent=currentPage===sections.length-1?'К общему впечатлению →':'Далее →';
        } else {
            stageProgress.textContent='Общее впечатление';
            pageIndicator.textContent=`Этап ${totalPages} из ${totalPages}`;
            nextBtn.textContent='Показать результат';
        }
        prevBtn.disabled=currentPage===0;
    }

    function goToPage(index, scroll=true) {
        if (index<0 || index>=totalPages) return;
        currentPage=index;
        document.querySelectorAll('.section-page').forEach(page => {
            page.classList.toggle('active', Number(page.dataset.page)===currentPage);
        });
        formMessage.textContent='';
        updateProgress();
        if (scroll) {
            const target=currentPage<sections.length
                ? document.querySelector(`.section-page[data-page="${currentPage}"]`)
                : impressionPage;
            if (target) {
                const sticky = document.querySelector('.progress-panel');
                const stickyHeight = sticky ? sticky.getBoundingClientRect().height : 0;
                const gap = window.matchMedia('(max-width: 760px)').matches ? 18 : 24;
                const top = target.getBoundingClientRect().top + window.scrollY - stickyHeight - gap;
                window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
            }
        }
    }

    function validateCurrentSection(sectionId) {
        const secCriteria=criteria.filter(c=>c.section===sectionId);
        const missing=secCriteria.filter(c=>getSelectedValue(c.n)===null);
        secCriteria.forEach(c=>{
            const row=document.querySelector(`[data-qid="${c.n}"]`);
            row?.classList.toggle('missing',missing.some(m=>m.n===c.n));
        });
        if (missing.length) {
            formMessage.textContent=`Заполните все критерии раздела. Пропущено: ${missing.length}.`;
            document.querySelector(`[data-qid="${missing[0].n}"]`)?.scrollIntoView({behavior:'smooth',block:'center'});
            return false;
        }
        return validateSectionComment(sectionId);
    }

    function validateSectionComment(sectionId) {
        const textarea=document.getElementById(`sectionComment${sectionId}`);
        if (!textarea) return true;
        const required=sectionHasPartial(sectionId);
        const ok=!required || textarea.value.trim().length>0;
        textarea.classList.toggle('invalid',!ok);
        if (!ok) {
            formMessage.textContent=`В разделе «${sectionById(sectionId).title}» при оценке 1 укажите конкретное отклонение в комментариях.`;
            if (sectionId-1 !== currentPage) goToPage(sectionId-1,false);
            textarea.scrollIntoView({behavior:'smooth',block:'center'});
            textarea.focus();
        }
        return ok;
    }

    function getScoreObject() {
        const values={}; let valid=true;
        criteria.forEach(c => {
            const value=getSelectedValue(c.n);
            if (!['2','1','0','NP'].includes(value)) valid=false; else values[c.n]=value;
        });
        return {values,valid};
    }

    function calculateResults() {
        const {values,valid}=getScoreObject();
        if (!valid) {
            formMessage.textContent='Ответьте на все 30 критериев.';
            const missing=criteria.find(c => getSelectedValue(c.n)===null);
            if (missing) {
                goToPage(missing.section-1,false);
                const row=document.querySelector(`[data-qid="${missing.n}"]`);
                row?.classList.add('missing'); row?.scrollIntoView({behavior:'smooth',block:'center'});
            }
            return;
        }
        for (const sec of sections) if (!validateSectionComment(sec.id)) return;
        formMessage.textContent='';

        const sectionResults=sections.map(sec => {
            let possible=sec.max, obtained=0, npCount=0;
            criteria.filter(c => c.section===sec.id).forEach(c => {
                const value=values[c.n];
                if (value==='NP') { possible-=2; npCount++; } else obtained += Number(value);
            });
            return {id:sec.id,title:sec.title,max:sec.max,possible,obtained,npCount,percent:possible>0?Math.round(obtained/possible*100):null,comment:(document.getElementById(`sectionComment${sec.id}`)?.value||'').trim()};
        });
        const overallPossible=sectionResults.reduce((s,r)=>s+r.possible,0);
        const overallObtained=sectionResults.reduce((s,r)=>s+r.obtained,0);
        const overallPercent=overallPossible>0?Math.round(overallObtained/overallPossible*100):null;
        lastResult={
            metadata:{callDate:callDate.value,visitDate:visitDate.value,visitTime:visitTime.value,scenario:'Первое знакомство с паделом, запись на занятие с тренером.'},
            values,sectionResults,overallPossible,overallObtained,overallPercent,
            impressions:{liked:(document.getElementById('likedText')?.value||'').trim(),discomfort:(document.getElementById('discomfortText')?.value||'').trim(),returnWish:(document.getElementById('returnText')?.value||'').trim()}
        };
        renderResults(lastResult);
    }

    function scoreLabel(value) { return value==='NP'?'Н/П':value; }

    function renderResults(data) {
        document.getElementById('overallPercent').textContent=data.overallPercent===null?'Н/П':String(data.overallPercent);
        document.querySelector('.total-percent-sign').hidden=data.overallPercent===null;
        document.getElementById('overallObtained').textContent=String(data.overallObtained);
        document.getElementById('overallPossible').textContent=String(data.overallPossible);
        document.getElementById('footPossible').textContent=String(data.overallPossible);
        document.getElementById('footObtained').textContent=String(data.overallObtained);
        document.getElementById('footPercent').textContent=data.overallPercent===null?'Н/П':`${data.overallPercent}%`;

        const stageBody=document.getElementById('stageTableBody'); stageBody.textContent='';
        data.sectionResults.forEach(r => {
            const tr=document.createElement('tr');
            const values=[r.title,r.max,r.possible,r.obtained,r.percent===null?'Н/П':`${r.percent}%`];
            const labels=['Этап','Максимальный','Возможный с учётом Н/П','Получено','Результат'];
            values.forEach((value,index) => {
                const td=document.createElement('td');
                td.textContent=String(value);
                td.dataset.label=labels[index];
                tr.appendChild(td);
            });
            stageBody.appendChild(tr);
        });

        const list=document.getElementById('criteriaResultList'); list.textContent='';
        criteria.forEach(c => {
            const row=document.createElement('div'); row.className='criterion-result';
            const no=document.createElement('div'); no.className='criterion-no'; no.textContent=String(c.n);
            const copy=document.createElement('div'); copy.className='criterion-copy';
            const strong=document.createElement('strong'); strong.textContent=c.title;
            const desc=document.createElement('span'); desc.textContent=c.desc; copy.append(strong,desc);
            const score=document.createElement('div'); score.className='criterion-score'; score.textContent=scoreLabel(data.values[c.n]);
            row.append(no,copy,score); list.appendChild(row);
        });

        const impressionSection=document.getElementById('overallImpressionResult');
        const impressionContent=document.getElementById('impressionResultContent'); impressionContent.textContent='';
        const prompts=[['Что особенно понравилось, превзошло ожидания?',data.impressions.liked],['Что вызвало неудобство или не соответствовало ожиданиям от премиальной арены?',data.impressions.discomfort],['Возникло ли желание вернуться? Что повлияло на это решение?',data.impressions.returnWish]];
        const any=prompts.some(([,v])=>v); impressionSection.hidden=!any;
        if (any) prompts.filter(([,v])=>v).forEach(([title,value]) => { const box=document.createElement('div'); box.className='impression-item'; const s=document.createElement('strong'); s.textContent=title; const p=document.createElement('p'); p.textContent=value; box.append(s,p); impressionContent.appendChild(box); });

        resultsSection.hidden=false; showToast('Результат рассчитан. Данные остаются только в этой вкладке браузера.','success'); resultsSection.scrollIntoView({behavior:'smooth',block:'start'});
    }

    form.addEventListener('change',event => {
        if (!(event.target instanceof HTMLInputElement) || event.target.type!=='radio') return;
        formMessage.textContent='';
        const qn=Number(event.target.name.replace('q',''));
        document.querySelector(`[data-qid="${qn}"]`)?.classList.remove('missing');
        updateProgress();
    });

    prevBtn.addEventListener('click',()=>goToPage(currentPage-1));
    nextBtn.addEventListener('click',()=>{
        if (currentPage < sections.length) {
            const sec=sections[currentPage];
            if (!validateCurrentSection(sec.id)) return;
            goToPage(currentPage+1);
        } else {
            calculateResults();
        }
    });

    function resetAll() {
        form.reset(); callDate.value=''; visitDate.value=''; visitTime.value='';
        document.querySelectorAll('.criteria-row').forEach(r=>r.classList.remove('missing'));
        document.querySelectorAll('textarea').forEach(t=>t.classList.remove('invalid'));
        resultsSection.hidden=true; lastResult=null; currentPage=0; goToPage(0,false); window.scrollTo({top:0,behavior:'smooth'});
    }
    retakeBtn.addEventListener('click',resetAll);

    function roundedRect(ctx,x,y,w,h,r) {
        const rr = Math.min(r,w/2,h/2);
        ctx.beginPath();
        ctx.moveTo(x+rr,y);
        ctx.arcTo(x+w,y,x+w,y+h,rr);
        ctx.arcTo(x+w,y+h,x,y+h,rr);
        ctx.arcTo(x,y+h,x,y,rr);
        ctx.arcTo(x,y,x+w,y,rr);
        ctx.closePath();
    }

    function wrapText(ctx,text,x,y,maxWidth,lineHeight,maxLines=999) {
        const words = String(text || '').split(/\s+/);
        let line = '';
        let lines = [];
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width > maxWidth && line) {
                lines.push(line);
                line = word;
                if (lines.length >= maxLines) break;
            } else {
                line = test;
            }
        }
        if (line && lines.length < maxLines) lines.push(line);
        lines.forEach((ln,i) => ctx.fillText(ln,x,y+i*lineHeight));
        return y + lines.length * lineHeight;
    }

    function basePdfPage(title, subtitle='') {
        const canvas = document.createElement('canvas');
        canvas.width = 1240;
        canvas.height = 1754;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle='#f7f2ec';ctx.fillRect(0,0,canvas.width,210);
        ctx.fillStyle='#c8977f';ctx.fillRect(0,0,18,canvas.height);
        ctx.fillStyle='#b07d65';ctx.font='700 26px Arial,sans-serif';ctx.fillText('RCC PADEL / ОЦЕНКА СЕРВИСА',92,72);
        ctx.fillStyle='#2d2b2a';ctx.font='700 45px Arial,sans-serif';ctx.fillText(title,92,132);
        if (subtitle) {ctx.fillStyle='#6f655b';ctx.font='23px Arial,sans-serif';wrapText(ctx,subtitle,92,176,1040,29,2);}
        return {canvas,ctx};
    }

    function drawSummaryPage(data) {
        const {canvas,ctx} = basePdfPage('Оценка качества клиентского сервиса','Падел-арены РМК');
        const ink='#2d2b2a', muted='#6f655b', copper='#c8977f', copperDark='#b07d65', soft='#f7f2ec', line='#e6ddd4';
        const margin=92;

        let y=270;
        ctx.fillStyle=muted;ctx.font='22px Arial,sans-serif';
        const metaParts=[];
        if(data.metadata.callDate) metaParts.push(`Дата звонка: ${data.metadata.callDate}`);
        if(data.metadata.visitDate) metaParts.push(`Дата визита: ${data.metadata.visitDate}`);
        if(data.metadata.visitTime) metaParts.push(`Время: ${data.metadata.visitTime}`);
        ctx.fillText(metaParts.join('   ·   ') || 'Даты и время не указаны',margin,y);
        y+=44;
        ctx.fillText('Сценарий: первое знакомство с паделом, запись на занятие с тренером.',margin,y);

        y+=65;
        roundedRect(ctx,margin,y,1056,200,28);ctx.fillStyle=soft;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle=muted;ctx.font='700 21px Arial,sans-serif';ctx.fillText('ИТОГОВАЯ ОЦЕНКА',margin+34,y+48);
        ctx.fillStyle=copperDark;ctx.font='700 70px Arial,sans-serif';
        ctx.fillText(data.overallPercent===null?'Н/П':String(data.overallPercent),margin+34,y+128);
        if(data.overallPercent!==null){ctx.font='700 32px Arial,sans-serif';ctx.fillText('%',margin+145,y+125);}
        ctx.fillStyle=ink;ctx.font='700 29px Arial,sans-serif';ctx.fillText(`Получено: ${data.overallObtained} из ${data.overallPossible} возможных`,margin+355,y+92);
        ctx.fillStyle=muted;ctx.font='22px Arial,sans-serif';ctx.fillText('Максимальный балл: 60 · возможный уменьшается при Н/П',margin+355,y+132);

        y+=270;
        ctx.fillStyle=ink;ctx.font='700 30px Arial,sans-serif';ctx.fillText('Результаты по этапам',margin,y);
        y+=34;
        const cols=[margin,660,780,910,1040];
        ctx.fillStyle='#eae3da';ctx.fillRect(margin,y,1056,50);
        ctx.fillStyle=ink;ctx.font='700 18px Arial,sans-serif';
        ['Этап','Макс.','Возможный*','Получено','%'].forEach((t,i)=>ctx.fillText(t,cols[i]+8,y+32));
        y+=50;
        ctx.font='18px Arial,sans-serif';
        data.sectionResults.forEach(r=>{
            ctx.fillStyle='#fff';ctx.fillRect(margin,y,1056,54);
            ctx.strokeStyle=line;ctx.strokeRect(margin,y,1056,54);
            ctx.fillStyle=ink;ctx.fillText(r.title,cols[0]+8,y+34);
            ctx.textAlign='right';
            ctx.fillText(String(r.max),cols[2]-15,y+34);
            ctx.fillText(String(r.possible),cols[3]-15,y+34);
            ctx.fillText(String(r.obtained),cols[4]-15,y+34);
            ctx.fillStyle=copperDark;ctx.fillText(r.percent===null?'Н/П':`${r.percent}%`,margin+1040,y+34);
            ctx.textAlign='left';
            y+=54;
        });

        y+=40;
        const impressions=[
            ['Что особенно понравилось, превзошло ожидания?',data.impressions.liked],
            ['Что вызвало неудобство или не соответствовало ожиданиям?',data.impressions.discomfort],
            ['Возникло ли желание вернуться? Что повлияло на это решение?',data.impressions.returnWish]
        ].filter(([,v])=>v);
        if(impressions.length){
            ctx.fillStyle=ink;ctx.font='700 28px Arial,sans-serif';ctx.fillText('Общее впечатление',margin,y);y+=38;
            impressions.forEach(([t,v])=>{
                ctx.fillStyle=ink;ctx.font='700 18px Arial,sans-serif';y=wrapText(ctx,t,margin,y,1040,25,2)+6;
                ctx.fillStyle=muted;ctx.font='18px Arial,sans-serif';y=wrapText(ctx,v,margin,y,1040,25,3)+18;
            });
        }
        ctx.fillStyle=muted;ctx.font='18px Arial,sans-serif';ctx.fillText('Итог характеризует конкретное посещение, а не качество работы всей арены.',margin,1685);
        return canvas;
    }

    function drawSectionPage(data, section) {
        const r=data.sectionResults.find(x=>x.id===section.id);
        const {canvas,ctx}=basePdfPage(`${section.id}. ${section.title}`,`Получено ${r.obtained} из ${r.possible} возможных · ${r.percent===null?'Н/П':r.percent+'%'}`);
        const ink='#2d2b2a',muted='#6f655b',copperDark='#b07d65',soft='#f7f2ec',line='#e6ddd4';
        const margin=92;
        let y=270;
        const secCriteria=criteria.filter(c=>c.section===section.id);
        secCriteria.forEach(c=>{
            roundedRect(ctx,margin,y,1056,170,20);ctx.fillStyle=soft;ctx.fill();ctx.strokeStyle=line;ctx.stroke();
            ctx.fillStyle=copperDark;ctx.font='700 23px Arial,sans-serif';ctx.fillText(String(c.n),margin+20,y+38);
            ctx.fillStyle=ink;ctx.font='700 22px Arial,sans-serif';
            wrapText(ctx,c.title,margin+65,y+37,800,28,2);
            ctx.fillStyle=copperDark;ctx.font='700 26px Arial,sans-serif';ctx.textAlign='right';ctx.fillText(scoreLabel(data.values[c.n]),margin+1020,y+39);ctx.textAlign='left';
            ctx.fillStyle=muted;ctx.font='18px Arial,sans-serif';
            wrapText(ctx,c.desc,margin+65,y+82,900,25,3);
            y+=188;
        });
        if(r.comment){
            ctx.fillStyle=ink;ctx.font='700 22px Arial,sans-serif';ctx.fillText('Комментарии и факты',margin,y+12);
            ctx.fillStyle=muted;ctx.font='18px Arial,sans-serif';wrapText(ctx,r.comment,margin,y+50,1040,25,6);
        }
        return canvas;
    }

    function dataUrlToBytes(dataUrl) {
        const comma=dataUrl.indexOf(',');
        const binary=atob(dataUrl.slice(comma+1));
        const out=new Uint8Array(binary.length);
        for(let i=0;i<binary.length;i++) out[i]=binary.charCodeAt(i);
        return out;
    }

    function concatBytes(parts) {
        const total=parts.reduce((s,p)=>s+p.length,0);
        const out=new Uint8Array(total);
        let offset=0;
        parts.forEach(p=>{out.set(p,offset);offset+=p.length;});
        return out;
    }

    function buildMultiImagePdf(images) {
        const enc=new TextEncoder();
        const chunks=[];const offsets=[0];let byteLength=0;
        const add=part=>{const bytes=typeof part==='string'?enc.encode(part):part;chunks.push(bytes);byteLength+=bytes.length;};
        const addObject=(num,parts)=>{offsets[num]=byteLength;add(`${num} 0 obj\n`);parts.forEach(add);add('\nendobj\n');};

        const pageNums=images.map((_,i)=>3+i*3);
        const maxObj=2+images.length*3;
        add('%PDF-1.4\n%âãÏÓ\n');
        addObject(1,['<< /Type /Catalog /Pages 2 0 R >>']);
        addObject(2,[`<< /Type /Pages /Kids [${pageNums.map(n=>n+' 0 R').join(' ')}] /Count ${images.length} >>`]);

        images.forEach((img,i)=>{
            const pageObj=3+i*3,imageObj=4+i*3,contentObj=5+i*3;
            addObject(pageObj,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${imageObj} 0 R >> >> /Contents ${contentObj} 0 R >>`]);
            addObject(imageObj,[`<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bytes.length} >>\nstream\n`,img.bytes,'\nendstream']);
            const content='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
            addObject(contentObj,[`<< /Length ${enc.encode(content).length} >>\nstream\n${content}endstream`]);
        });

        const xrefOffset=byteLength;
        add(`xref\n0 ${maxObj+1}\n`);
        add('0000000000 65535 f \n');
        for(let i=1;i<=maxObj;i++) add(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);
        add(`trailer\n<< /Size ${maxObj+1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
        return concatBytes(chunks);
    }

    function downloadPdf() {
        if(!lastResult){showToast('Сначала рассчитайте результат.','error');return;}
        try{
            const canvases=[drawSummaryPage(lastResult),...sections.map(s=>drawSectionPage(lastResult,s))];
            const images=canvases.map(c=>({width:c.width,height:c.height,bytes:dataUrlToBytes(c.toDataURL('image/jpeg',.92))}));
            const pdfBytes=buildMultiImagePdf(images);
            const blob=new Blob([pdfBytes],{type:'application/pdf'});
            const url=URL.createObjectURL(blob);
            const a=document.createElement('a');
            const date=lastResult.metadata.visitDate || new Date().toISOString().slice(0,10);
            a.href=url;
            a.download=`RCC_Padel_оценка_сервиса_${date}.pdf`;
            document.body.appendChild(a);a.click();a.remove();
            window.setTimeout(()=>URL.revokeObjectURL(url),1000);
            showToast('PDF сформирован и скачан.','success');
        }catch(err){
            console.error(err);
            showToast('Не удалось сформировать PDF.','error');
        }
    }

    downloadPdfBtn.addEventListener('click',downloadPdf);


    renderSections();
    impressionPage.dataset.page=String(sections.length);
    goToPage(0,false);
})();
