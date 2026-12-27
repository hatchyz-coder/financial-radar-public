/* FinancialRadar 絞り込み診断データ
 * 出典：フェーズ1一次情報ファイル（確認日 2026-12-20）
 *   ファクタリング: factoring-official-data-20261220.md
 *   法人カード   : businesscard-official-data-20261220.md
 *   事業融資     : businessloan-official-data-20261220.md（設問設計は businessloan-finder-design.md）
 *   会計ソフト   : accounting-official-data-20261227.md（確認日 2026-12-27）
 * 属性値の約束：true/false は公式の明記がある場合のみ。公式で確認できない属性は null（＝公式未開示）。
 * null の候補は絞り込みで除外せず、「公式未開示のため要確認」のバッジを付けて残す。
 * ブランド等、一部属性は 2026-12-20 に各社公式サイトで再確認した値（報告書の対応表に明記）。
 */
window.FINDER_DATA = {
  factoring: {
    unit: "社",
    totalLabel: "ファクタリング会社",
    questions: [
      {
        id: "entity", label: "事業形態は？",
        options: [
          { value: "corp", label: "法人", rule: { type: "any" } },
          { value: "sole", label: "個人事業主", rule: { type: "notFalse", attr: "sole", attrLabel: "個人事業主の可否" } }
        ]
      },
      {
        id: "amount", label: "売掛金額の目安は？",
        options: [
          { value: "le30", label: "30万円以下", rule: { type: "minLte", attr: "min", max: 30, attrLabel: "買取下限" } },
          { value: "le100", label: "30万〜100万円", rule: { type: "minLte", attr: "min", max: 100, attrLabel: "買取下限" } },
          { value: "over100", label: "100万円超", rule: { type: "minLte", attr: "min", max: 999999, attrLabel: "買取下限" } }
        ]
      },
      {
        id: "speed", label: "入金までの希望は？",
        options: [
          { value: "urgent", label: "即日〜翌日", rule: { type: "notFalse", attr: "sameDay", attrLabel: "即日対応" } },
          { value: "fewdays", label: "数日でよい", rule: { type: "any" } },
          { value: "norush", label: "急がない", rule: { type: "any" } }
        ]
      },
      {
        id: "privacy", label: "取引先への秘匿性は？",
        options: [
          { value: "secret", label: "知られたくない（2社間希望）", rule: { type: "notFalse", attr: "twoParty", attrLabel: "2社間の取扱い" } },
          { value: "either", label: "どちらでも", rule: { type: "any" } }
        ]
      },
      {
        id: "registration", label: "債権譲渡登記は？",
        options: [
          { value: "avoid", label: "避けたい", rule: { type: "notFalse", attr: "noReg", attrLabel: "債権譲渡登記" } },
          { value: "either", label: "どちらでも", rule: { type: "any" } }
        ]
      }
    ],
    items: [
      { id: "betrading", name: "ビートレーディング", badge: "ビ", color: "#0f4c81", url: "https://betrading.jp/corporation/",
        summary: "手数料は平均値開示（2社間 平均9.4％）／最短2時間／必要書類2点",
        tags: ["最短2時間", "償還請求権なし（明記）", "必要書類2点"],
        attrs: { sole: true, min: 1, sameDay: true, twoParty: true, noReg: null } },
      { id: "ququmo", name: "QuQuMo（株式会社アクティブサポート）", badge: "Q", color: "#2c5f8a", url: "https://px.a8.net/svt/ejp?a8mat=4BIZXF+2D51TU+4JGG+BWVTE",
        summary: "2社間のみ／手数料1％〜（上限は公式未開示）／最短2時間／登記不要",
        tags: ["2社間のみ", "登記不要（明記）", "最短2時間"],
        attrs: { sole: true, min: null, sameDay: true, twoParty: true, noReg: true } },
      { id: "chushokigyo", name: "日本中小企業金融サポート機構", badge: "日", color: "#1a2332", url: "https://chushokigyo-support.or.jp/",
        summary: "手数料1.5％〜／買取1万円〜／最短3時間（オンライン型は最短40分）",
        tags: ["買取1万円〜", "最短40分（オンライン型）", "必要書類2点"],
        attrs: { sole: true, min: 1, sameDay: true, twoParty: null, noReg: null } },
      { id: "no1", name: "株式会社No.1", badge: "N", color: "#3d5a76", url: "https://px.a8.net/svt/ejp?a8mat=4BIZXF+26LA6A+4EKW+5YJRM",
        summary: "手数料 2社間0.5％〜15％（上限まで開示）／最短30分／買取50万円〜",
        tags: ["最短30分", "手数料の上限まで開示", "買取50万円〜"],
        attrs: { sole: true, min: 50, sameDay: true, twoParty: true, noReg: null } },
      { id: "accel", name: "アクセルファクター", badge: "ア", color: "#5a6577", url: "https://accelfacter.co.jp/",
        summary: "手数料 2社間3％〜／最短2時間／買取下限なし／登記は必須ではない（FAQ）",
        tags: ["買取下限なし", "最短2時間", "登記は必須ではない"],
        attrs: { sole: true, min: 0, sameDay: true, twoParty: true, noReg: true } },
      { id: "paytoday", name: "PayToday", badge: "P", color: "#48749c", url: "https://h.accesstrade.net/sp/cc?rk=0100pyyo00p68m",
        summary: "2社間のみ／手数料1％〜9.5％／最短30分（FAQでは最短1営業日以内とも表記）／登記不要",
        tags: ["2社間のみ", "登記不要（明記）", "手数料1％〜9.5％"],
        attrs: { sole: true, min: 0, sameDay: true, twoParty: true, noReg: true } },
      { id: "ennavi", name: "えんナビ", badge: "え", color: "#274b6d", url: "https://h.accesstrade.net/sp/cc?rk=0100pz0400p68m",
        summary: "手数料は公式未開示／最短2時間／買取下限なし・上限は無制限表記／必要書類2点",
        tags: ["最短2時間", "必要書類2点", "買取下限なし"],
        attrs: { sole: true, min: 0, sameDay: true, twoParty: null, noReg: null } },
      { id: "mentor", name: "メンターキャピタル", badge: "メ", color: "#6b87a3", url: "https://mentor-capital.jp/",
        summary: "手数料は公式未開示／最短即日／登記は原則不要（登記保留）／償還請求権なし（明記）",
        tags: ["最短即日", "登記は原則不要", "償還請求権なし（明記）"],
        attrs: { sole: true, min: null, sameDay: true, twoParty: null, noReg: true } },
      { id: "try", name: "TRY（株式会社SKO）", badge: "T", color: "#173f63", url: "https://www.factoring-try-sko.co.jp/",
        summary: "手数料 2社間3％〜・3社間1.2％〜／最短即日／買取10万円〜／登記不要",
        tags: ["登記不要（明記）", "償還請求権なし（明記）", "最短即日"],
        attrs: { sole: true, min: 10, sameDay: true, twoParty: true, noReg: true } },
      { id: "factorplan", name: "ファクタープラン", badge: "フ", color: "#54687e", url: "https://www.factorplan.net/",
        summary: "法人限定（個人事業主は不可）／手数料は公式未開示／最短即日／買取上限5,000万円",
        tags: ["法人限定", "最短即日", "買取上限5,000万円"],
        attrs: { sole: false, min: null, sameDay: true, twoParty: null, noReg: null } },
      { id: "easyfactor", name: "Easy factor（株式会社No.1）", badge: "E", color: "#38618c", url: "https://px.a8.net/svt/ejp?a8mat=4BIZXF+218DQA+4EKW+HV7V6",
        summary: "手数料 2社間2％〜8％／最短60分（FAQでは通常2〜5営業日程度とも表記）／登記不要",
        tags: ["登記不要（明記）", "手数料2％〜8％", "償還請求権なし（明記）"],
        attrs: { sole: true, min: null, sameDay: true, twoParty: true, noReg: true } },
      { id: "paytner", name: "ペイトナー", badge: "ペ", color: "#22425f", url: "https://paytner.co.jp/",
        summary: "手数料 一律10％＋振込手数料330円／買取1万円〜（初回上限50万円）／審査後、最短即日",
        tags: ["手数料 一律10％", "買取1万円〜", "少額向け"],
        attrs: { sole: true, min: 1, sameDay: true, twoParty: null, noReg: null } },
      { id: "labol", name: "ラボル", badge: "ラ", color: "#7d9dbd", url: "https://labol.co.jp/",
        summary: "手数料 一律10％（他費用なし）／買取1万円〜／最短30分／買取対象は法人宛請求書のみ",
        tags: ["手数料 一律10％", "最短30分", "買取1万円〜"],
        attrs: { sole: true, min: 1, sameDay: true, twoParty: null, noReg: null } },
      { id: "nishinihon", name: "西日本ファクター", badge: "西", color: "#2a4a6b", url: "https://px.a8.net/svt/ejp?a8mat=4BIZXF+1ZG2WY+3XT0+5YJRM",
        summary: "手数料は公式関西サイトで2.8％〜15％／最短即日／買取10万円〜／償還請求権なし（明記）",
        tags: ["最短即日", "償還請求権なし（明記）", "買取10万円〜"],
        attrs: { sole: true, min: 10, sameDay: true, twoParty: true, noReg: null } },
      { id: "topmanagement", name: "トップマネジメント", badge: "ト", color: "#43586e", url: "https://top-management.co.jp/",
        summary: "手数料 2社間3.5％〜・3社間0.5％〜／最短2時間／買取上限3億円／全てノンリコース（明記）",
        tags: ["最短2時間", "償還請求権なし（明記）", "買取上限3億円"],
        attrs: { sole: true, min: null, sameDay: true, twoParty: true, noReg: null } }
    ]
  },
  card: {
    unit: "券種",
    totalLabel: "法人カード",
    questions: [
      {
        id: "entity", label: "事業形態は？",
        options: [
          { value: "corp", label: "法人", rule: { type: "any" } },
          { value: "sole", label: "個人事業主", rule: { type: "notFalse", attr: "sole", attrLabel: "個人事業主の可否" } }
        ]
      },
      {
        id: "period", label: "開業からの期間は？",
        options: [
          { value: "first", label: "1年未満", rule: { type: "notFalse", attr: "firstYear", attrLabel: "開業1年未満での申込可否" } },
          { value: "over", label: "1年以上", rule: { type: "any" } }
        ]
      },
      {
        id: "fee", label: "年会費は？",
        options: [
          { value: "free", label: "無料に限る", rule: { type: "notFalse", attr: "feeFree", attrLabel: "年会費" } },
          { value: "paid", label: "有料でもよい", rule: { type: "any" } }
        ]
      },
      {
        id: "priority", label: "重視することは？",
        options: [
          { value: "etc", label: "ETC・追加カード", rule: { type: "notFalse", attr: "etc", attrLabel: "ETC・追加カード" } },
          { value: "accounting", label: "会計ソフト連携", rule: { type: "notFalse", attr: "accounting", attrLabel: "会計ソフト連携" } },
          { value: "points", label: "ポイント還元", rule: { type: "notFalse", attr: "points", attrLabel: "ポイント還元" } },
          { value: "invoice", label: "請求書払い", rule: { type: "notFalse", attr: "invoice", attrLabel: "請求書払い" } }
        ]
      },
      {
        id: "brand", label: "決済ブランドの希望は？",
        options: [
          { value: "any", label: "指定なし", rule: { type: "any" } },
          { value: "visa", label: "Visa", rule: { type: "brand", attr: "brands", brand: "Visa", attrLabel: "決済ブランド" } },
          { value: "mastercard", label: "Mastercard", rule: { type: "brand", attr: "brands", brand: "Mastercard", attrLabel: "決済ブランド" } },
          { value: "jcb", label: "JCB", rule: { type: "brand", attr: "brands", brand: "JCB", attrLabel: "決済ブランド" } },
          { value: "amex", label: "Amex", rule: { type: "brand", attr: "brands", brand: "Amex", attrLabel: "決済ブランド" } }
        ]
      }
    ],
    items: [
      { id: "trunk", name: "三井住友カード Trunkオーナーズ（旧ビジネスオーナーズ）一般", short: "Trunk", color: "#0f4c81", light: false, url: "https://www.smbc-card.com/camp/biz_owners_smbc/index.html",
        summary: "年会費は永年無料／追加カード18枚まで無料／還元 通常0.5％（条件で最大1.5％）",
        tags: ["年会費 永年無料", "追加カード18枚まで無料", "登記簿・決算書不要"],
        attrs: { sole: true, firstYear: null, feeFree: true, etc: true, accounting: true, points: true, invoice: true, brands: ["Visa"] } },
      { id: "upsider", name: "UPSIDER", short: "UPSIDER", color: "#1a2332", light: false, url: "https://up-sider.com/",
        summary: "年会費無料／追加カード無制限・無料／還元 基本1.0％〜／限度額 最大15億円",
        tags: ["追加カード無制限・無料", "限度額 最大15億円", "還元 基本1.0％〜"],
        attrs: { sole: false, firstYear: true, feeFree: true, etc: null, accounting: true, points: true, invoice: null, brands: ["Visa"] } },
      { id: "bakuraku", name: "バクラクビジネスカード", short: "バクラク", color: "#2c5f8a", light: false, url: "https://bakuraku.jp/card/",
        summary: "年会費無料／還元 0.8％キャッシュバック（ETC・税金等は対象外）／追加カードはバーチャル無料",
        tags: ["年会費無料", "0.8％キャッシュバック", "限度額 5億円以上の実績"],
        attrs: { sole: null, firstYear: null, feeFree: true, etc: true, accounting: null, points: true, invoice: null, brands: null } },
      { id: "freee", name: "freeeカード Unlimited", short: "freee", color: "#48749c", light: false, url: "https://www.freee.co.jp/card/corporate/",
        summary: "年会費無料／追加カード無制限・無料／還元0.5％（月50万円未満は0.3％）／freee会計へ明細同期",
        tags: ["追加カード無制限・無料", "freee会計と同期", "限度額 最大5億円"],
        attrs: { sole: false, firstYear: null, feeFree: true, etc: true, accounting: true, points: true, invoice: null, brands: ["Visa"] } },
      { id: "jcb", name: "JCB一般法人カード", short: "JCB", color: "#274b6d", light: false, url: "https://www.jcb.co.jp/corporate/houjin/ippan.html",
        summary: "年会費1,375円（オンライン入会のみ初年度無料）／ETCは枚数制限なし・発行無料／還元 200円=1ポイント",
        tags: ["ETC 枚数制限なし・無料", "会計連携先が広い", "限度額 10万〜500万円"],
        attrs: { sole: true, firstYear: null, feeFree: false, etc: true, accounting: true, points: true, invoice: null, brands: ["JCB"] } },
      { id: "amexgreen", name: "アメリカン・エキスプレス・ビジネス・グリーン", short: "グリーン", color: "#54687e", light: false, url: "https://www.americanexpress.com/ja-jp/credit-cards/green-business-corp-card/",
        summary: "本会員年会費は公式未開示／追加カード最大99枚／ETC無料（基本会員20枚まで）／還元 100円=1ポイント",
        tags: ["追加カード最大99枚", "登記直後でも申込可（公式）", "ETC無料・20枚まで"],
        attrs: { sole: true, firstYear: true, feeFree: null, etc: true, accounting: true, points: true, invoice: null, brands: ["Amex"] } },
      { id: "amexgold", name: "アメリカン・エキスプレス・ビジネス・ゴールド", short: "ゴールド", color: "#e5c15c", light: true, url: "https://www.americanexpress.com/ja-jp/credit-cards/gold-business-corp-card/",
        summary: "年会費49,500円／追加カード最大99枚／ETC無料（基本会員20枚まで）／還元 100円=1ポイント（対象店は3ポイント）",
        tags: ["追加カード最大99枚", "ETC無料・20枚まで", "限度額は個別設定"],
        attrs: { sole: true, firstYear: null, feeFree: false, etc: true, accounting: true, points: true, invoice: null, brands: ["Amex"] } },
      { id: "saisoncobalt", name: "セゾンコバルト・ビジネス・アメリカン・エキスプレス・カード", short: "コバルト", color: "#22425f", light: false, url: "https://www.saisoncard.co.jp/amextop/cp-af-cat/cobalt.html",
        summary: "年会費無料／追加カード最大9枚・無料／ETC無料（1カード5枚まで）／登記簿・決算書不要",
        tags: ["年会費無料", "登記簿・決算書不要", "ETC無料・5枚まで"],
        attrs: { sole: true, firstYear: null, feeFree: true, etc: true, accounting: true, points: true, invoice: null, brands: ["Amex"] } },
      { id: "saisonplatinum", name: "セゾンプラチナ・ビジネス・アメリカン・エキスプレス・カード", short: "プラチナ", color: "#d9dee7", light: true, url: "https://www.saisoncard.co.jp/amextop/cp-af-cat/pb.html",
        summary: "年会費33,000円／追加カード最大9枚／ETC無料（1カード5枚まで）／個人与信・最大9,990万円",
        tags: ["限度額 最大9,990万円", "登記簿・決算書不要", "ETC無料・5枚まで"],
        attrs: { sole: true, firstYear: null, feeFree: false, etc: true, accounting: true, points: true, invoice: null, brands: ["Amex"] } },
      { id: "lifecard", name: "ライフカードビジネスライトプラス（スタンダード）", short: "ライフ", color: "#6b87a3", light: false, url: "https://www.lifecard.co.jp/card/credit/bussinesslight/",
        summary: "年会費無料（未利用の年は手数料1,650円）／従業員カード最大3枚・無料／ETC無料／決算資料不要",
        tags: ["年会費無料", "決算資料不要（公式）", "ブランドはVisa／Mastercard／JCBから選択"],
        attrs: { sole: true, firstYear: null, feeFree: true, etc: true, accounting: null, points: null, invoice: null, brands: ["Visa", "Mastercard", "JCB"] } },
      { id: "rakuten", name: "楽天ビジネスカード", short: "楽天", color: "#38618c", light: false, url: "https://support.rakuten-card.jp/faq/show/46474",
        summary: "年会費2,200円（別途 楽天プレミアムカード11,000円が必要）／ETC 1枚目無料、2枚目以降550円／枚",
        tags: ["ETC 1枚目無料", "公式未開示の項目が多い"],
        attrs: { sole: null, firstYear: null, feeFree: false, etc: true, accounting: null, points: null, invoice: null, brands: null } },
      { id: "orico", name: "オリコ EX Gold for Business", short: "EX Gold", color: "#e5c15c", light: true, url: "https://www.orico.co.jp/information/service/20250627_1.html",
        summary: "本会員年会費は公式未開示／メンバーカード（追加）1,100円／枚。その他の条件は公式商品ページで再確認が必要",
        tags: ["公式未開示の項目が多い"],
        attrs: { sole: null, firstYear: null, feeFree: null, etc: null, accounting: null, points: null, invoice: null, brands: null } },
      { id: "mufg", name: "三菱UFJカード ビジネス", short: "三菱UFJ", color: "#43586e", light: false, url: "https://www.cr.mufg.jp/business/card/list/busi/mufgcard.html",
        summary: "年会費 使用者1名につき1,375円／ETC発行手数料1,650円／還元 1,000円=1ポイント／限度額 40万〜80万円",
        tags: ["Visa／Mastercard", "還元 1,000円=1ポイント", "限度額 40万〜80万円"],
        attrs: { sole: true, firstYear: null, feeFree: false, etc: true, accounting: null, points: true, invoice: null, brands: ["Visa", "Mastercard"] } },
      { id: "diners", name: "ダイナースクラブ ビジネスカード", short: "ダイナース", color: "#173f63", light: false, url: "https://www.diners.co.jp/ja/entry_form/corporate/businesscardtoha.html",
        summary: "年会費33,000円／追加カード最大4枚まで無料／ETC無料（基本会員5枚まで）／還元 100円=1ポイント・有効期限なし",
        tags: ["ポイント有効期限なし", "登記事項証明書は不要（公式）", "ETC無料・5枚まで"],
        attrs: { sole: true, firstYear: null, feeFree: false, etc: true, accounting: null, points: true, invoice: null, brands: ["Diners Club"] } }
    ]
  },
  loan: {
    unit: "件",
    totalLabel: "事業融資・ビジネスローン",
    sortUnknownLast: true,
    questions: [
      {
        id: "entity", label: "事業形態は？",
        options: [
          { value: "corp", label: "法人", rule: { type: "any" } },
          { value: "sole", label: "個人事業主", rule: { type: "notFalse", attr: "sole", attrLabel: "個人事業主の可否" } }
        ]
      },
      {
        id: "amount", label: "必要な金額は？",
        options: [
          { value: "le100", label: "〜100万円", rule: { type: "loanAmount", attr: "limitMax", minAttr: "limitMin", needMin: 0, needMax: 100, attrLabel: "限度額" } },
          { value: "b100_500", label: "100万〜500万円", rule: { type: "loanAmount", attr: "limitMax", minAttr: "limitMin", needMin: 100, needMax: 500, attrLabel: "限度額" } },
          { value: "b500_1000", label: "500万〜1,000万円", rule: { type: "loanAmount", attr: "limitMax", minAttr: "limitMin", needMin: 500, needMax: 1000, attrLabel: "限度額" } },
          { value: "over1000", label: "1,000万円超", rule: { type: "loanAmount", attr: "limitMax", minAttr: "limitMin", needMin: 1000, needMax: null, strictMin: true, attrLabel: "限度額" } }
        ]
      },
      {
        id: "speed", label: "いつまでに必要ですか？",
        note: "公庫は相談・面談と事業計画の確認を経る手続きのため、数日で完結する性質のものではありません（申込から融資までの標準日数は公式に数値公表されていません）。",
        options: [
          { value: "urgent", label: "即日〜数日", rule: { type: "notFalse", attr: "fast", attrLabel: "審査・融資スピード" } },
          { value: "month", label: "1か月程度は待てる", rule: { type: "any" } },
          { value: "norush", label: "急がない（計画的に）", rule: { type: "any" } }
        ]
      },
      {
        id: "guarantee", label: "担保・保証人の用意はできますか？",
        options: [
          { value: "avoid", label: "担保・保証人は避けたい", rule: { type: "guarantee", mode: "avoid", attrLabel: "担保・保証人" } },
          { value: "repOk", label: "代表者の連帯保証なら可", rule: { type: "guarantee", mode: "repOk", attrLabel: "担保・保証人" } },
          { value: "securedOk", label: "担保の提供も可", rule: { type: "any" },
            note: "担保を提供できる場合は、本表の商品以外にも、アイフルの不動産担保ローンやファンドワンの担保型商品など、担保型の選択肢も広がります。" }
        ]
      },
      {
        id: "sector", label: "日本政策金融公庫も含めて検討しますか？",
        options: [
          { value: "include", label: "含める（低コストを優先）", rule: { type: "any" } },
          { value: "exclude", label: "含めない（手続きの軽さを優先）", rule: { type: "sector", exclude: "public", attrLabel: "機関区分" },
            note: "公庫の基準利率は年2.85〜5.45％（2026年12月1日現在）です。コスト面の比較材料として、結果に残して比べることもできます。" },
          { value: "either", label: "どちらでも", rule: { type: "any" } }
        ]
      }
    ],
    items: [
      { id: "jfc-startup", name: "日本政策金融公庫「新規開業・スタートアップ支援資金」", badge: "公", color: "#0f4c81", url: "https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html", adFree: true,
        summary: "基準利率 年2.85〜5.45％（担保・申告期数による）／限度額7,200万円／面談と事業計画の確認あり",
        tags: ["公庫（国民生活事業）", "限度額7,200万円", "創業前後が対象"],
        attrs: { sole: true, limitMax: 7200, limitMin: null, fast: null, gSole: "consult", gCorp: "consult", sector: "public" } },
      { id: "jfc-general", name: "日本政策金融公庫「一般貸付」", badge: "公", color: "#2c5f8a", url: "https://www.jfc.go.jp/n/finance/search/index_k_02.html", adFree: true,
        summary: "基準利率 年2.85〜5.45％（条件による）／限度額4,800万円（特定設備資金は7,200万円）",
        tags: ["公庫（国民生活事業）", "限度額4,800万円", "ほとんどの業種が対象"],
        attrs: { sole: true, limitMax: 4800, limitMin: null, fast: null, gSole: null, gCorp: null, sector: "public" } },
      { id: "ag", name: "AGビジネスサポート「事業者向けビジネスローン」", badge: "A", color: "#1a2332", url: "https://www.aiful-bf.co.jp/products/business_loan/",
        summary: "実質年率3.1％〜18.0％／50万円〜1,000万円／最短即日融資が可能（公式）",
        tags: ["最短即日（公式）", "担保不要", "法人は代表者連帯保証が原則"],
        attrs: { sole: true, limitMax: 1000, limitMin: 50, fast: true, gSole: "none", gCorp: "rep", sector: "private" } },
      { id: "vip", name: "ドコモ・ファイナンス「VIPローンカード BUSINESS」", badge: "V", color: "#3d5a76", url: "https://finance.docomo.ne.jp/loan/vipbusiness/entry/terms.html",
        summary: "実質年率6.0％〜17.8％／契約枠50万円〜500万円／カードローン型（リボルビング）",
        tags: ["枠の範囲で繰り返し利用", "個人事業主は業歴1年以上", "担保・保証人の表記に注意"],
        attrs: { sole: true, limitMax: 500, limitMin: 50, fast: null, gSole: "caution", gCorp: "caution", sector: "private" } },
      { id: "bizloan-docomo", name: "ドコモ・ファイナンス「BUSINESS LOAN」", badge: "B", color: "#48749c", url: "https://finance.docomo.ne.jp/lp/business/entry",
        summary: "実質年率4.8％〜17.6％／10万円〜1,000万円／証書貸付型（完済型）・最長10年",
        tags: ["証書貸付型", "最長10年"],
        attrs: { sole: true, limitMax: 1000, limitMin: 10, fast: null, gSole: null, gCorp: null, sector: "private" } },
      { id: "aiful", name: "アイフル「事業サポートプラン」無担保ローン", badge: "ア", color: "#5a6577", url: "https://www.aiful.co.jp/borrow/products/jsupport/",
        summary: "実質年率3.0％〜18.0％／1万円〜500万円／個人プランは申込から契約までWeb完結",
        tags: ["個人プランは担保・連帯保証人 原則不要", "法人プランは代表者連帯保証が原則"],
        attrs: { sole: true, limitMax: 500, limitMin: 1, fast: null, gSole: "none", gCorp: "rep", sector: "private" } },
      { id: "fund1", name: "ファンドワン「事業者ローン」", badge: "フ", color: "#6b87a3", url: "https://fund-1.jp/service/",
        summary: "実質年率10.00％〜18.00％／30万円〜500万円／担保・保証人は原則不要（公式）",
        tags: ["対象は法人（公式）", "担保型の別商品もあり"],
        attrs: { sole: null, limitMax: 500, limitMin: 30, fast: null, gSole: "none", gCorp: "none", sector: "private" } },
      { id: "paypay", name: "PayPay銀行「ビジネスローン」", badge: "P", color: "#274b6d", url: "https://www.paypay-bank.co.jp/business/loan/soleproprietor/about.html",
        summary: "年2.2％〜14.0％（変動金利）／10万円〜1,000万円／当座貸越型（枠を作って必要なときだけ借りる）",
        tags: ["当座貸越型", "担保・保証人 不要（個人事業主向け商品要項）", "変動金利・年次見直しあり"],
        attrs: { sole: true, limitMax: 1000, limitMin: 10, fast: null, gSole: "none", gCorp: null, sector: "private" } },
      { id: "mrf", name: "MRF（株式会社エム・アール・エフ）事業者向けローン", badge: "M", color: "#43586e", url: "https://px.a8.net/svt/ejp?a8mat=4BIZXF+3CV24I+33NG+5YJRM",
        summary: "金利はプランにより 契約年率4.00％〜（実質年率15.00％以内）／10万円〜3億円／全プラン担保型",
        tags: ["担保型（不動産・売掛債権等）", "限度額は最大3億円（プランによる）", "対応エリアは西日本中心＋東京・大阪等"],
        attrs: { sole: true, limitMax: 30000, limitMin: 10, fast: null, gSole: "secured", gCorp: "secured", sector: "private" } },
      { id: "bizlending", name: "三菱UFJ銀行「Biz LENDING」", badge: "三", color: "#173f63", url: "https://lending.corporate.bk.mufg.jp/",
        summary: "年0.8％〜14.0％（金利以外の手数料なし）／50万円〜1,000万円／申込から入金まで最短2営業日（公式）",
        tags: ["法人のみ・同行口座が条件", "無担保・無保証（公式）", "決算書不要"],
        attrs: { sole: false, limitMax: 1000, limitMin: 50, fast: true, gSole: null, gCorp: "none", sector: "private" } }
    ]
  },
  accounting: {
    unit: "件",
    totalLabel: "会計ソフト・関連サービス",
    questions: [
      {
        id: "entity", label: "事業形態は？",
        options: [
          { value: "corp", label: "法人", rule: { type: "any" } },
          { value: "sole", label: "個人事業主", rule: { type: "notFalse", attr: "sole", attrLabel: "個人事業主の可否" } }
        ]
      },
      {
        id: "purpose", label: "いちばんの目的は？",
        options: [
          { value: "bookkeeping", label: "日々の記帳", rule: { type: "any" } },
          { value: "tax", label: "確定申告・決算", rule: { type: "notFalse", attr: "taxReturn", attrLabel: "確定申告・決算対応" } },
          { value: "invoice", label: "請求書作成", rule: { type: "notFalse", attr: "invoice", attrLabel: "請求書機能" } },
          { value: "payroll", label: "給与まで一式", rule: { type: "notFalse", attr: "payroll", attrLabel: "給与計算・連携" } }
        ]
      },
      {
        id: "filing", label: "申告の種類は？",
        options: [
          { value: "blue", label: "青色申告", rule: { type: "notFalse", attr: "blue", attrLabel: "青色申告対応" } },
          { value: "white", label: "白色申告", rule: { type: "notFalse", attr: "white", attrLabel: "白色申告対応" } },
          { value: "corp", label: "法人申告", rule: { type: "notFalse", attr: "corpFiling", attrLabel: "法人申告対応" } },
          { value: "unknown", label: "まだ分からない", rule: { type: "any" } }
        ]
      },
      {
        id: "autoimport", label: "明細の自動取込は必要？",
        options: [
          { value: "need", label: "必要", rule: { type: "notFalse", attr: "autoImport", attrLabel: "明細の自動取込" } },
          { value: "either", label: "どちらでも", rule: { type: "any" } }
        ]
      }
    ],
    items: [
      { id: "freee", name: "freee会計", badge: "f", color: "#0f4c81", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+9712O2+3SPO+9FDI8Y",
        summary: "法人 年払い月額換算2,980円〜／個人 年払い11,760円〜（税抜）／請求書作成は全法人プランに含む",
        tags: ["明細取得・自動仕訳", "請求書作成・管理（全法人プラン）", "給与はfreee人事労務と連携（スタンダード〜）"],
        attrs: { sole: true, taxReturn: true, invoice: true, payroll: true, blue: null, white: null, corpFiling: true, autoImport: true } },
      { id: "moneyforward", name: "マネーフォワード クラウド会計", badge: "M", color: "#2c5f8a", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+99ET36+3SPO+8RK61U",
        summary: "法人 年払い月額2,480円〜／個人 年払い月額900円〜（税抜）／2027年6月に法人向け料金改定予定",
        tags: ["請求書・給与が基本料金の対象範囲に含まれる", "銀行・クレジット明細の自動取込", "2027年6月に法人向け料金改定予定"],
        attrs: { sole: true, taxReturn: true, invoice: true, payroll: true, blue: null, white: null, corpFiling: true, autoImport: true } },
      { id: "yayoi-next", name: "弥生会計 Next", badge: "弥", color: "#1a2332", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+9B73WI+35XE+6IP2Q",
        summary: "法人向け／年34,800円〜（税抜・直販価格、年額表示のみ）／プラン別の機能差は価格表では公式未開示",
        tags: ["法人専用", "年額表示のみ（月契約額は公式未開示）"],
        attrs: { sole: false, taxReturn: null, invoice: null, payroll: null, blue: null, white: null, corpFiling: true, autoImport: null } },
      { id: "yayoi-blue", name: "やよいの青色申告 オンライン", badge: "青", color: "#3d5a76", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+9B73WI+35XE+5YJRM",
        summary: "個人事業主・青色申告専用／年11,800円〜（税抜・直販価格）／プランの差は主にサポート範囲",
        tags: ["青色申告専用", "個人事業主向け"],
        attrs: { sole: true, taxReturn: true, invoice: null, payroll: null, blue: true, white: false, corpFiling: false, autoImport: null } },
      { id: "yayoi-white", name: "やよいの白色申告 オンライン", badge: "白", color: "#5a6577", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+9B73WI+35XE+601S2",
        summary: "個人事業主・白色申告専用／フリープラン0円（永年）〜（税抜・直販価格）",
        tags: ["白色申告専用", "フリープラン0円（永年）"],
        attrs: { sole: true, taxReturn: true, invoice: null, payroll: null, blue: false, white: true, corpFiling: false, autoImport: null } },
      { id: "misoca", name: "Misoca", badge: "ミ", color: "#48749c", url: "https://px.a8.net/svt/ejp?a8mat=4BJ0PL+9CDZ42+2ZJ4+5YJRM",
        summary: "請求書作成サービス／無料プラン（月10通）〜年8,800円（税抜）／記帳・申告の機能はなく会計ソフトが別途必要",
        tags: ["請求書作成に特化", "郵送代行1通210円", "有料プランは初年度無償キャンペーン中（2027年3月31日申込分まで）"],
        attrs: { sole: true, taxReturn: false, invoice: true, payroll: null, blue: null, white: null, corpFiling: false, autoImport: null } },
      { id: "taxnap", name: "タックスナップ", badge: "タ", color: "#274b6d", url: "https://taxnap.com/",
        summary: "確定申告アプリ（個人専用）／無料プラン〜年11,760円（税抜・Web申込時）／法人は対象外",
        tags: ["スマホで申告書の作成・提出まで完結", "スワイプ仕分け・AI科目判定", "請求書・給与の機能は公式未開示"],
        attrs: { sole: true, taxReturn: true, invoice: null, payroll: null, blue: null, white: null, corpFiling: false, autoImport: null } }
    ]
  }
};
