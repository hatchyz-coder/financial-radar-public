/* FinancialRadar 絞り込み診断エンジン（Vanilla JS / 外部依存なし）
 * 仕様：設問に1つ答えるたびに結果を再計算して絞り込む。
 * 公式未開示（属性値 null）の候補は除外せず、「公式未開示のため要確認」バッジを付けて残す。
 * 評価ロジックは window.FinderCore として公開し、単体テスト可能にしてある。
 */
(function () {
  "use strict";

  /* ---------- 評価ロジック（DOM非依存） ---------- */

  function findOption(question, value) {
    for (var i = 0; i < question.options.length; i++) {
      if (question.options[i].value === value) return question.options[i];
    }
    return null;
  }

  // 1つのルールに対する判定：
  // 'pass' | 'fail' | 'unknown'（＝attrLabelで未開示バッジ）
  // | { unknownText: "そのまま表示する要確認バッジ文" } | { note: "注記文" }
  function checkRule(item, rule, answers) {
    if (!rule || rule.type === "any") return "pass";
    var attrs = item.attrs || {};
    var val = attrs[rule.attr];
    if (rule.type === "notFalse") {
      if (val === false) return "fail";
      if (val === null || typeof val === "undefined") return "unknown";
      return "pass";
    }
    if (rule.type === "minLte") {
      if (val === null || typeof val === "undefined") return "unknown";
      return val <= rule.max ? "pass" : "fail";
    }
    if (rule.type === "brand") {
      if (val === null || typeof val === "undefined") return "unknown";
      return val.indexOf(rule.brand) >= 0 ? "pass" : "fail";
    }
    if (rule.type === "loanAmount") {
      // 希望金額帯（万円）に対して限度額上限が届くか。needMax=null は上限なし帯
      var max = attrs[rule.attr];
      if (max === null || typeof max === "undefined") return "unknown";
      if (rule.strictMin ? max <= rule.needMin : max < rule.needMin) return "fail";
      if (rule.needMax != null && max < rule.needMax) {
        return { note: "限度額の上限は" + max + "万円です（希望帯の上限には届きません）" };
      }
      var min = rule.minAttr ? attrs[rule.minAttr] : null;
      if (min != null && rule.needMin === 0 && min >= 50) {
        return { note: "取扱いは" + min + "万円からです" };
      }
      return "pass";
    }
    if (rule.type === "guarantee") {
      // 担保・保証人：事業形態（entity設問の回答）で参照する属性を切り替える
      var ent = answers ? answers[rule.entityQuestion || "entity"] : null;
      var vals;
      if (ent === "corp") vals = [attrs.gCorp];
      else if (ent === "sole") vals = [attrs.gSole];
      else vals = [attrs.gCorp, attrs.gSole];
      var bad = rule.mode === "repOk" ? { secured: true } : { rep: true, secured: true };
      var badCount = 0, i;
      for (i = 0; i < vals.length; i++) { if (bad[vals[i]]) badCount++; }
      if (badCount === vals.length) return "fail";
      if (badCount > 0) return { note: "法人と個人事業主で担保・保証人の扱いが異なります" };
      for (i = 0; i < vals.length; i++) {
        if (vals[i] === "consult") return { unknownText: "担保・保証人は個別相談（公式表記）のため要確認" };
      }
      for (i = 0; i < vals.length; i++) {
        if (vals[i] === "caution") return { unknownText: "担保・保証人は公式内で表記に注意（要確認）" };
      }
      for (i = 0; i < vals.length; i++) {
        if (vals[i] === null || typeof vals[i] === "undefined") return "unknown";
      }
      return "pass";
    }
    if (rule.type === "sector") {
      var sec = attrs.sector;
      if (sec === null || typeof sec === "undefined") return "pass";
      return sec === rule.exclude ? "fail" : "pass";
    }
    return "pass";
  }

  // アイテム全体の評価：{ visible, unknowns: [attrLabel | {text}], notes: [text] }
  function evaluate(item, questions, answers) {
    var unknowns = [];
    var notes = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var v = answers[q.id];
      if (!v) continue;
      var opt = findOption(q, v);
      if (!opt) continue;
      var r = checkRule(item, opt.rule, answers);
      if (r === "fail") return { visible: false, unknowns: unknowns, notes: notes };
      if (r === "unknown") {
        if (unknowns.indexOf(opt.rule.attrLabel) < 0) unknowns.push(opt.rule.attrLabel);
      } else if (r && typeof r === "object") {
        if (r.unknownText) {
          var found = false;
          unknowns.forEach(function (u) {
            if (u && typeof u === "object" && u.text === r.unknownText) found = true;
          });
          if (!found) unknowns.push({ text: r.unknownText });
        }
        if (r.note && notes.indexOf(r.note) < 0) notes.push(r.note);
      }
    }
    return { visible: true, unknowns: unknowns, notes: notes };
  }

  // 全アイテムを評価して表示対象と件数を返す
  // data.sortUnknownLast のときは、適合が確認できている候補を先に並べる（安定ソート）
  function filterItems(data, answers) {
    var results = [];
    for (var i = 0; i < data.items.length; i++) {
      var ev = evaluate(data.items[i], data.questions, answers);
      if (ev.visible) {
        results.push({ item: data.items[i], unknowns: ev.unknowns, notes: ev.notes });
      }
    }
    if (data.sortUnknownLast) {
      results.sort(function (a, b) {
        return (a.unknowns.length ? 1 : 0) - (b.unknowns.length ? 1 : 0);
      });
    }
    return results;
  }

  window.FinderCore = {
    checkRule: checkRule,
    evaluate: evaluate,
    filterItems: filterItems,
    findOption: findOption
  };

  /* ---------- DOM 実装 ---------- */

  if (typeof document === "undefined") return;
  var DATA = window.FINDER_DATA;
  if (!DATA) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function initFinder(root) {
    var key = root.getAttribute("data-finder");
    var data = DATA[key];
    if (!data) return;

    var answers = {};   // questionId -> optionValue
    var history = [];   // 回答した順（直前の条件を外すために使用）

    /* 設問UI */
    var qWrap = el("div", "finder-questions");
    var chipButtons = {}; // questionId -> { value -> button }
    data.questions.forEach(function (q) {
      var qBox = el("div", "finder-q");
      qBox.appendChild(el("p", "finder-q-label", q.label));
      var chips = el("div", "finder-chips");
      chipButtons[q.id] = {};
      q.options.forEach(function (opt) {
        var btn = el("button", "finder-chip", opt.label);
        btn.type = "button";
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("click", function () {
          if (answers[q.id] === opt.value) {
            delete answers[q.id];
            history = history.filter(function (h) { return h !== q.id; });
          } else {
            answers[q.id] = opt.value;
            history = history.filter(function (h) { return h !== q.id; });
            history.push(q.id);
          }
          render();
        });
        chipButtons[q.id][opt.value] = btn;
        chips.appendChild(btn);
      });
      qBox.appendChild(chips);
      if (q.note) qBox.appendChild(el("p", "finder-q-note", q.note));
      qWrap.appendChild(qBox);
    });
    root.appendChild(qWrap);

    /* ステータス行（件数＋リセット） */
    var status = el("div", "finder-status");
    var count = el("p", "finder-count");
    count.setAttribute("aria-live", "polite");
    var resetBtn = el("button", "finder-reset", "条件をリセット");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", function () {
      answers = {};
      history = [];
      render();
    });
    status.appendChild(count);
    status.appendChild(resetBtn);
    root.appendChild(status);

    /* 選択中オプションに付随する案内文（該当オプションがある場合のみ表示） */
    var optNotes = el("div", "finder-opt-notes");
    optNotes.hidden = true;
    root.appendChild(optNotes);

    /* 0件時の案内 */
    var emptyBox = el("div", "finder-empty");
    emptyBox.hidden = true;
    var emptyMsg = el("p", "finder-empty-msg",
      "条件に合う候補がありません。条件を1つ外すと候補が戻ります。");
    var undoBtn = el("button", "finder-undo");
    undoBtn.type = "button";
    undoBtn.addEventListener("click", function () {
      var last = history.pop();
      if (last) delete answers[last];
      render();
    });
    emptyBox.appendChild(emptyMsg);
    emptyBox.appendChild(undoBtn);
    root.appendChild(emptyBox);

    /* 結果グリッド */
    var grid = el("div", "finder-grid");
    root.appendChild(grid);

    function buildCard(result) {
      var item = result.item;
      var card = el("article", "finder-card");

      var head = el("div", "finder-card-head");
      if (key === "card") {
        var mini = el("span", "mini-card" + (item.light ? " mini-card-light" : ""));
        mini.style.setProperty("--card", item.color);
        mini.setAttribute("aria-hidden", "true");
        var chip = el("span", "mini-card-chip");
        var nm = el("span", "mini-card-name", item.short);
        mini.appendChild(chip);
        mini.appendChild(nm);
        head.appendChild(mini);
      } else {
        var badge = el("span", "co-badge", item.badge);
        badge.style.setProperty("--badge", item.color);
        badge.setAttribute("aria-hidden", "true");
        head.appendChild(badge);
      }
      var title = el("h3", "finder-card-name");
      var link = el("a", null, item.name);
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener";
      title.appendChild(link);
      head.appendChild(title);
      card.appendChild(head);

      if ((item.tags && item.tags.length) || item.adFree) {
        var tags = el("div", "finder-tags");
        if (item.adFree) {
          tags.appendChild(el("span", "finder-tag finder-adfree",
            "広告対象外・公式案内リンクのみ"));
        }
        (item.tags || []).forEach(function (t) {
          tags.appendChild(el("span", "finder-tag", t));
        });
        card.appendChild(tags);
      }

      card.appendChild(el("p", "finder-summary", item.summary));

      if (result.unknowns.length) {
        var uw = el("div", "finder-unknowns");
        result.unknowns.forEach(function (label) {
          var text = (label && typeof label === "object")
            ? label.text
            : label + "は公式未開示のため要確認";
          uw.appendChild(el("span", "finder-unknown-badge", text));
        });
        card.appendChild(uw);
      }

      if (result.notes && result.notes.length) {
        var nw = el("div", "finder-notes");
        result.notes.forEach(function (n) {
          nw.appendChild(el("span", "finder-note-badge", n));
        });
        card.appendChild(nw);
      }

      var official = el("a", "finder-official", "公式サイトを見る");
      official.href = item.url;
      official.target = "_blank";
      official.rel = "noopener";
      card.appendChild(official);
      return card;
    }

    function render() {
      // チップの選択状態
      data.questions.forEach(function (q) {
        q.options.forEach(function (opt) {
          var btn = chipButtons[q.id][opt.value];
          var on = answers[q.id] === opt.value;
          btn.classList.toggle("is-selected", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
      });

      var results = filterItems(data, answers);
      var answeredCount = Object.keys(answers).length;
      var total = data.items.length;

      if (answeredCount === 0) {
        count.textContent = total + data.unit + "すべてを表示しています。条件に答えると、その場で絞り込まれます。";
      } else {
        count.textContent = total + data.unit + "中 " + results.length + data.unit + "が条件に合います";
      }
      resetBtn.disabled = answeredCount === 0;

      // 選択中オプションの案内文
      optNotes.textContent = "";
      var noteCount = 0;
      data.questions.forEach(function (q) {
        var v = answers[q.id];
        if (!v) return;
        var opt = findOption(q, v);
        if (opt && opt.note) {
          optNotes.appendChild(el("p", "finder-opt-note", opt.note));
          noteCount++;
        }
      });
      optNotes.hidden = noteCount === 0;

      grid.textContent = "";
      results.forEach(function (r) { grid.appendChild(buildCard(r)); });

      if (results.length === 0 && answeredCount > 0) {
        var lastId = history[history.length - 1];
        var lastQ = null;
        data.questions.forEach(function (q) { if (q.id === lastId) lastQ = q; });
        undoBtn.textContent = lastQ
          ? "直前の条件（" + lastQ.label + "）を外す"
          : "直前の条件を外す";
        emptyBox.hidden = false;
      } else {
        emptyBox.hidden = true;
      }
    }

    /* URLハッシュからの初期回答（共有・プレビュー用）例：#finder=entity:sole,amount:le30 */
    (function applyHash() {
      var m = /(?:^|[#&])finder=([^&]+)/.exec(window.location.hash || "");
      if (!m) return;
      decodeURIComponent(m[1]).split(",").forEach(function (pair) {
        var kv = pair.split(":");
        if (kv.length !== 2) return;
        var q = null;
        data.questions.forEach(function (qq) { if (qq.id === kv[0]) q = qq; });
        if (q && findOption(q, kv[1])) {
          answers[q.id] = kv[1];
          history.push(q.id);
        }
      });
    })();

    render();
  }

  function boot() {
    var roots = document.querySelectorAll(".finder[data-finder]");
    for (var i = 0; i < roots.length; i++) initFinder(roots[i]);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
