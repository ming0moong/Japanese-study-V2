
    const kanaBaseHira = [
      { kana: 'あ', romaji: 'a', meaning: '아' },
      { kana: 'い', romaji: 'i', meaning: '이' },
      { kana: 'う', romaji: 'u', meaning: '우' },
      { kana: 'え', romaji: 'e', meaning: '에' },
      { kana: 'お', romaji: 'o', meaning: '오' },
      { kana: 'か', romaji: 'ka', meaning: '카' },
      { kana: 'き', romaji: 'ki', meaning: '키' },
      { kana: 'く', romaji: 'ku', meaning: '쿠' },
      { kana: 'け', romaji: 'ke', meaning: '케' },
      { kana: 'こ', romaji: 'ko', meaning: '코' },
      { kana: 'さ', romaji: 'sa', meaning: '사' },
      { kana: 'し', romaji: 'shi', meaning: '시' },
      { kana: 'す', romaji: 'su', meaning: '스' },
      { kana: 'せ', romaji: 'se', meaning: '세' },
      { kana: 'そ', romaji: 'so', meaning: '소' },
      { kana: 'た', romaji: 'ta', meaning: '타' },
      { kana: 'ち', romaji: 'chi', meaning: '치' },
      { kana: 'つ', romaji: 'tsu', meaning: '츠' },
      { kana: 'て', romaji: 'te', meaning: '테' },
      { kana: 'と', romaji: 'to', meaning: '토' }
    ];

    const kanaBaseKata = [
      { kana: 'ア', romaji: 'a', meaning: '아' },
      { kana: 'イ', romaji: 'i', meaning: '이' },
      { kana: 'ウ', romaji: 'u', meaning: '우' },
      { kana: 'エ', romaji: 'e', meaning: '에' },
      { kana: 'オ', romaji: 'o', meaning: '오' },
      { kana: 'カ', romaji: 'ka', meaning: '카' },
      { kana: 'キ', romaji: 'ki', meaning: '키' },
      { kana: 'ク', romaji: 'ku', meaning: '쿠' },
      { kana: 'ケ', romaji: 'ke', meaning: '케' },
      { kana: 'コ', romaji: 'ko', meaning: '코' },
      { kana: 'サ', romaji: 'sa', meaning: '사' },
      { kana: 'シ', romaji: 'shi', meaning: '시' },
      { kana: 'ス', romaji: 'su', meaning: '스' },
      { kana: 'セ', romaji: 'se', meaning: '세' },
      { kana: 'ソ', romaji: 'so', meaning: '소' },
      { kana: 'タ', romaji: 'ta', meaning: '타' },
      { kana: 'チ', romaji: 'chi', meaning: '치' },
      { kana: 'ツ', romaji: 'tsu', meaning: '츠' },
      { kana: 'テ', romaji: 'te', meaning: '테' },
      { kana: 'ト', romaji: 'to', meaning: '토' }
    ];

    const kanaChallengeHira = [
      ...kanaBaseHira,
      { kana: 'な', romaji: 'na', meaning: '나' },
      { kana: 'に', romaji: 'ni', meaning: '니' },
      { kana: 'ぬ', romaji: 'nu', meaning: '누' },
      { kana: 'ね', romaji: 'ne', meaning: '네' },
      { kana: 'の', romaji: 'no', meaning: '노' },
      { kana: 'は', romaji: 'ha', meaning: '하' },
      { kana: 'ひ', romaji: 'hi', meaning: '히' },
      { kana: 'ふ', romaji: 'fu', meaning: '후' },
      { kana: 'へ', romaji: 'he', meaning: '헤' },
      { kana: 'ほ', romaji: 'ho', meaning: '호' },
      { kana: 'れ', romaji: 're', meaning: '레' },
      { kana: 'わ', romaji: 'wa', meaning: '와' },
      { kana: 'を', romaji: 'wo', meaning: '오/조사' },
      { kana: 'ん', romaji: 'n', meaning: '응/ㄴ' },
      { kana: 'が', romaji: 'ga', meaning: '가' },
      { kana: 'ぎ', romaji: 'gi', meaning: '기' },
      { kana: 'ぐ', romaji: 'gu', meaning: '구' },
      { kana: 'げ', romaji: 'ge', meaning: '게' },
      { kana: 'ご', romaji: 'go', meaning: '고' },
      { kana: 'ぱ', romaji: 'pa', meaning: '파' },
      { kana: 'ぴ', romaji: 'pi', meaning: '피' },
      { kana: 'ぷ', romaji: 'pu', meaning: '푸' },
      { kana: 'ぺ', romaji: 'pe', meaning: '페' },
      { kana: 'ぽ', romaji: 'po', meaning: '포' },
      { kana: 'きゃ', romaji: 'kya', meaning: '캬' },
      { kana: 'しゅ', romaji: 'shu', meaning: '슈' },
      { kana: 'ちょ', romaji: 'cho', meaning: '초' }
    ];

    const kanaChallengeKata = [
      ...kanaBaseKata,
      { kana: 'ナ', romaji: 'na', meaning: '나' },
      { kana: 'ニ', romaji: 'ni', meaning: '니' },
      { kana: 'ヌ', romaji: 'nu', meaning: '누' },
      { kana: 'ネ', romaji: 'ne', meaning: '네' },
      { kana: 'ノ', romaji: 'no', meaning: '노' },
      { kana: 'ハ', romaji: 'ha', meaning: '하' },
      { kana: 'ヒ', romaji: 'hi', meaning: '히' },
      { kana: 'フ', romaji: 'fu', meaning: '후' },
      { kana: 'ヘ', romaji: 'he', meaning: '헤' },
      { kana: 'ホ', romaji: 'ho', meaning: '호' },
      { kana: 'レ', romaji: 're', meaning: '레' },
      { kana: 'ワ', romaji: 'wa', meaning: '와' },
      { kana: 'ヲ', romaji: 'wo', meaning: '오/조사' },
      { kana: 'ン', romaji: 'n', meaning: '응/ㄴ' },
      { kana: 'ガ', romaji: 'ga', meaning: '가' },
      { kana: 'ギ', romaji: 'gi', meaning: '기' },
      { kana: 'グ', romaji: 'gu', meaning: '구' },
      { kana: 'ゲ', romaji: 'ge', meaning: '게' },
      { kana: 'ゴ', romaji: 'go', meaning: '고' },
      { kana: 'パ', romaji: 'pa', meaning: '파' },
      { kana: 'ピ', romaji: 'pi', meaning: '피' },
      { kana: 'プ', romaji: 'pu', meaning: '푸' },
      { kana: 'ペ', romaji: 'pe', meaning: '페' },
      { kana: 'ポ', romaji: 'po', meaning: '포' },
      { kana: 'キャ', romaji: 'kya', meaning: '캬' },
      { kana: 'シュ', romaji: 'shu', meaning: '슈' },
      { kana: 'チョ', romaji: 'cho', meaning: '초' }
    ];

    
    const quizTierData = {
      n5: {
        label: 'JLPT N5',
        rewardCorrect: 24,
        rewardWrong: 7,
        guide: 'N5는 기본 회화와 짧은 문장 독해야. 너무 유아틱하진 않게, 진짜 입문 실력 체크 느낌으로 잡아뒀어.',
        phrases: [
          { jp: '今 電車に 乗っています', roma: 'ima densha ni notteimasu', ko: '지금 전철을 타고 있어요', memo: '〜ています = 지금 진행 중인 상태.' },
          { jp: '宿題が 終わってから ゲームします', roma: 'shukudai ga owatte kara geemu shimasu', ko: '숙제가 끝나고 나서 게임해요', memo: '〜てから = ~한 뒤에.' },
          { jp: 'もう 一度 説明してください', roma: 'mou ichido setsumei shite kudasai', ko: '한 번 더 설명해 주세요', memo: '부탁할 때 자주 나오는 표현.' },
          { jp: 'まだ 昼ご飯を 食べていません', roma: 'mada hirugohan o tabeteimasen', ko: '아직 점심을 먹지 않았어요', memo: 'まだ ~ていません = 아직 ~하지 않았다.' },
          { jp: '友だちに 会いに 行きます', roma: 'tomodachi ni ai ni ikimasu', ko: '친구를 만나러 가요', memo: '동사ます형 + に行く = ~하러 가다.' },
          { jp: '道が 少し 込んでいます', roma: 'michi ga sukoshi kondeimasu', ko: '길이 조금 막혀 있어요', memo: '상태를 말할 때도 〜ています를 많이 써.' },
          { jp: '日本の 冬は 思ったより 寒いです', roma: 'nihon no fuyu wa omotta yori samui desu', ko: '일본의 겨울은 생각보다 추워요', memo: '〜より = ~보다.' }
        ],
        questions: [
          {
            question: '今 電車に 乗っています 의 뜻은?',
            choices: ['지금 전철을 타고 있어요', '곧 전철을 탈 거예요', '전철에서 내렸어요', '전철을 놓쳤어요'],
            answer: '지금 전철을 타고 있어요',
            note: '乗っています 는 지금 타고 있는 진행 상태야.'
          },
          {
            question: '宿題が 終わってから ゲームします 의 뜻은?',
            choices: ['숙제가 끝나고 나서 게임해요', '게임을 하다가 숙제해요', '숙제를 이미 다 했어요', '게임은 하지 않을 거예요'],
            answer: '숙제가 끝나고 나서 게임해요',
            note: '〜てから = 순서를 나타내는 표현.'
          },
          {
            question: 'もう 一度 説明してください 는 언제 쓰기 좋을까?',
            choices: ['설명을 다시 듣고 싶을 때', '상대를 칭찬할 때', '헤어질 때 인사할 때', '길을 다 알 때'],
            answer: '설명을 다시 듣고 싶을 때',
            note: 'もう一度 = 한 번 더, 〜してください = ~해 주세요.'
          },
          {
            question: 'まだ 昼ご飯を 食べていません 의 뜻은?',
            choices: ['아직 점심을 먹지 않았어요', '방금 점심을 먹었어요', '점심을 먹고 싶지 않아요', '점심을 두 번 먹었어요'],
            answer: '아직 점심을 먹지 않았어요',
            note: 'まだ 와 〜ていません 가 같이 오면 “아직 안 했다” 느낌이 강해.'
          },
          {
            question: '友だちに 会いに 行きます 의 뜻은?',
            choices: ['친구를 만나러 가요', '친구와 같이 와요', '친구한테 연락해요', '친구를 집에 보내요'],
            answer: '친구를 만나러 가요',
            note: '会いに行きます = 만나러 갑니다.'
          },
          {
            question: 'ここで 写真を 撮らないでください 의 의미는?',
            choices: ['여기서 사진 찍지 말아 주세요', '여기서 사진 찍어도 돼요', '사진을 바로 보여 주세요', '여기 사진관이 있나요?'],
            answer: '여기서 사진 찍지 말아 주세요',
            note: '〜ないでください = ~하지 말아 주세요.'
          },
          {
            question: '日本の 冬は 思ったより 寒いです 의 뉘앙스로 맞는 것은?',
            choices: ['일본 겨울이 예상보다 춥다', '일본 겨울은 전혀 춥지 않다', '겨울보다 여름이 더 춥다', '생각 없이 겨울을 좋아한다'],
            answer: '일본 겨울이 예상보다 춥다',
            note: '思ったより = 생각한 것보다.'
          },
          {
            question: 'どのくらい 日本語を 勉強していますか 의 뜻은?',
            choices: ['일본어를 얼마나 오래 공부하고 있나요?', '일본어를 왜 공부하나요?', '일본어 교재가 몇 권 있나요?', '일본어 시험이 언제인가요?'],
            answer: '일본어를 얼마나 오래 공부하고 있나요?',
            note: 'どのくらい = 얼마나 / 어느 정도.'
          },
          {
            question: '明日は 残業しません 의 뜻은?',
            choices: ['내일은 야근하지 않아요', '내일은 야근하고 싶어요', '어제 야근했어요', '내일은 일찍 끝날지 몰라요'],
            answer: '내일은 야근하지 않아요',
            note: '残業 = 잔업, 야근.'
          },
          {
            question: 'コーヒーを 飲みませんか 의 느낌으로 가장 가까운 것은?',
            choices: ['커피 한잔할래요?', '커피는 절대 안 마셔요', '커피를 혼자 마실 거예요', '커피를 이미 다 쏟았어요'],
            answer: '커피 한잔할래요?',
            note: '〜ませんか 는 부드러운 권유 표현이야.'
          },
          {
            question: '道が 少し 込んでいます 의 뜻은?',
            choices: ['길이 조금 막혀 있어요', '길이 아주 한산해요', '길을 잃어버렸어요', '길을 새로 만들고 있어요'],
            answer: '길이 조금 막혀 있어요',
            note: '込んでいます = 붐비다, 막혀 있다.'
          },
          {
            question: '先に シャワーを 浴びても いいですか 의 뜻은?',
            choices: ['먼저 샤워해도 될까요?', '샤워를 같이할까요?', '샤워는 하면 안 돼요', '샤워를 벌써 했어요'],
            answer: '먼저 샤워해도 될까요?',
            note: '〜てもいいですか = ~해도 될까요? 허락을 구할 때.'
          }
        ]
      },
      n4: {
        label: 'JLPT N4',
        rewardCorrect: 32,
        rewardWrong: 9,
        guide: 'N4는 이유·예정·습관·추측이 슬슬 섞여. 단어만 아는 걸로는 살짝 부족하게 만들어뒀어.',
        phrases: [
          { jp: '日本語の ニュースが 少しずつ 聞き取れるように なりました', roma: 'nihongo no nyuusu ga sukoshizutsu kikitoreru you ni narimashita', ko: '일본어 뉴스를 조금씩 알아들을 수 있게 되었어요', memo: '〜ようになる = 상태 변화.' },
          { jp: '忙しくても 毎日 十分は 復習するように しています', roma: 'isogashikutemo mainichi juppun wa fukushuu suru you ni shiteimasu', ko: '바빠도 매일 10분은 복습하려고 하고 있어요', memo: '〜ようにしている = 습관적으로 노력하다.' },
          { jp: '来月から 新しい 仕事を 始める予定です', roma: 'raigetsu kara atarashii shigoto o hajimeru yotei desu', ko: '다음 달부터 새 일을 시작할 예정이에요', memo: '〜予定です = 예정이다.' },
          { jp: 'さっき 駅に 着いたばかりです', roma: 'sakki eki ni tsuita bakari desu', ko: '방금 역에 도착했어요', memo: '〜たばかり = 막 ~했다.' },
          { jp: '雨が 降るかもしれないので 傘を 持って行きます', roma: 'ame ga furu kamo shirenai node kasa o motte ikimasu', ko: '비가 올지도 몰라서 우산을 가져가요', memo: 'かもしれない = ~일지도 모른다.' },
          { jp: 'なるべく 日本語で 日記を 書くように しています', roma: 'narubeku nihongo de nikki o kaku you ni shiteimasu', ko: '가능한 한 일본어로 일기를 쓰려고 하고 있어요', memo: 'なるべく = 가능한 한.' },
          { jp: '週末は 友だちと 映画を 見に 行くことに なりました', roma: 'shuumatsu wa tomodachi to eiga o mi ni iku koto ni narimashita', ko: '주말에 친구와 영화를 보러 가게 되었어요', memo: '〜ことになる = 그렇게 정해지다.' }
        ],
        questions: [
          {
            question: '日本語の ニュースが 少しずつ 聞き取れるように なりました 의 뜻은?',
            choices: ['일본어 뉴스를 조금씩 알아들을 수 있게 되었어요', '일본어 뉴스를 만들게 되었어요', '뉴스를 전혀 못 듣겠어요', '일본어 뉴스를 매일 써요'],
            answer: '일본어 뉴스를 조금씩 알아들을 수 있게 되었어요',
            note: '聞き取れるようになりました = 들을 수 있게 되었다는 변화.'
          },
          {
            question: 'さっき 駅に 着いたばかりです 의 느낌으로 가장 가까운 것은?',
            choices: ['방금 역에 도착했어요', '역에 곧 도착할 거예요', '역에서 오래 기다렸어요', '역에서 막 출발했어요'],
            answer: '방금 역에 도착했어요',
            note: '〜たばかり = 막 ~한 참.'
          },
          {
            question: '雨が 降るかもしれないので 傘を 持って行きます 의 뜻은?',
            choices: ['비가 올지도 몰라서 우산을 가져가요', '비가 오니까 우산을 버릴게요', '비가 절대 안 오니 우산이 필요 없어요', '우산을 잃어버려서 비를 기다려요'],
            answer: '비가 올지도 몰라서 우산을 가져가요',
            note: 'かもしれない = 확정은 아니지만 가능성이 있음.'
          },
          {
            question: '忙しくても 毎日 十分は 復習するように しています 의 뜻은?',
            choices: ['바빠도 매일 10분은 복습하려고 해요', '바쁘면 복습을 완전히 쉬어요', '복습은 주말에만 해요', '10분 안에 다 외워야 해요'],
            answer: '바빠도 매일 10분은 복습하려고 해요',
            note: '〜ようにしている = 습관으로 유지하려고 한다.'
          },
          {
            question: '来月から 新しい 仕事を 始める予定です 의 뜻은?',
            choices: ['다음 달부터 새 일을 시작할 예정이에요', '지난달부터 새 일을 했어요', '새 일을 그만둘 예정이에요', '새 일은 아직 상상만 해요'],
            answer: '다음 달부터 새 일을 시작할 예정이에요',
            note: '予定です = 계획/예정.'
          },
          {
            question: 'この薬を 飲めば、少し 楽に なると 思います 의 뜻은?',
            choices: ['이 약을 먹으면 조금 나아질 것 같아요', '약을 먹으면 더 힘들 거예요', '약을 먹지 말아야 해요', '이미 다 나았어요'],
            answer: '이 약을 먹으면 조금 나아질 것 같아요',
            note: '〜ば = ~하면, と思います = ~라고 생각하다.'
          },
          {
            question: '日本に いたとき、毎朝 コンビニで コーヒーを 買っていました 의 뜻은?',
            choices: ['일본에 있었을 때 매일 아침 편의점에서 커피를 샀어요', '일본에 갈 때마다 커피를 안 마셨어요', '편의점에서 일했어요', '아침마다 커피를 만들었어요'],
            answer: '일본에 있었을 때 매일 아침 편의점에서 커피를 샀어요',
            note: '〜ていました 는 과거의 습관을 나타낼 수도 있어.'
          },
          {
            question: '彼は 来ないと 言っていたのに、急に 来ました 의 뉘앙스로 맞는 것은?',
            choices: ['안 온다더니 갑자기 왔어요', '온다고 했고 예정대로 왔어요', '갑자기 안 오게 됐어요', '아예 약속이 없었어요'],
            answer: '안 온다더니 갑자기 왔어요',
            note: '〜のに = 기대와 다른 결과.'
          },
          {
            question: '遅れても 大丈夫ですが、必ず 連絡してください 의 뜻은?',
            choices: ['늦어도 괜찮지만 꼭 연락해 주세요', '늦으면 절대 안 돼요', '연락하지 말고 바로 오세요', '늦을 것 같으면 취소하세요'],
            answer: '늦어도 괜찮지만 꼭 연락해 주세요',
            note: '〜ても大丈夫 = ~해도 괜찮다.'
          },
          {
            question: 'まだ 決めていないなら、ゆっくり 考えても いいよ 의 뜻은?',
            choices: ['아직 안 정했으면 천천히 생각해도 돼', '빨리 지금 당장 정해야 해', '이미 결정했으니 바꾸지 마', '더 이상 생각하지 마'],
            answer: '아직 안 정했으면 천천히 생각해도 돼',
            note: '〜なら = ~라면.'
          },
          {
            question: '週末は 友だちと 映画を 見に 行くことに なりました 의 뜻은?',
            choices: ['주말에 친구와 영화를 보러 가게 되었어요', '주말에 혼자 공부하게 되었어요', '영화는 못 보게 되었어요', '친구가 주말에 집에 와요'],
            answer: '주말에 친구와 영화를 보러 가게 되었어요',
            note: '〜ことになりました = 그렇게 정해졌다.'
          },
          {
            question: 'なるべく 日本語で 日記を 書くように しています 의 느낌으로 맞는 것은?',
            choices: ['가능한 한 일본어로 일기를 쓰려고 해요', '일기를 아예 안 쓰려고 해요', '일기는 항상 영어로만 써요', '일본어 일기를 이미 포기했어요'],
            answer: '가능한 한 일본어로 일기를 쓰려고 해요',
            note: 'なるべく = 가능한 한, 〜ようにしている = 의식해서 실천하다.'
          }
        ]
      },
      n3: {
        label: 'JLPT N3',
        rewardCorrect: 40,
        rewardWrong: 12,
        guide: 'N3는 뉘앙스, 부분부정, 인과관계가 들어가. 그냥 단어 뜻만 알면 못 맞히게 살짝 꼬아놨어.',
        phrases: [
          { jp: '高いからといって、必ずしも 使いやすいわけでは ありません', roma: 'takai kara to itte, kanarazushimo tsukaiyasui wake de wa arimasen', ko: '비싸다고 해서 반드시 쓰기 쉬운 것은 아니에요', memo: '부분부정 + “그렇다고 해서 꼭 그런 건 아니다”.' },
          { jp: '時間に 余裕が あるうちに、必要な 資料を まとめておくことに しています', roma: 'jikan ni yoyuu ga aru uchi ni, hitsuyou na shiryou o matomete oku koto ni shiteimasu', ko: '시간 여유가 있을 때 필요한 자료를 미리 정리해 두기로 하고 있어요', memo: '〜うちに + 〜ことにしている.' },
          { jp: '体調が 悪いわけでは ないが、今日は 家で ゆっくりしたい', roma: 'taichou ga warui wake de wa nai ga, kyou wa ie de yukkuri shitai', ko: '몸 상태가 나쁜 건 아니지만 오늘은 집에서 푹 쉬고 싶어요', memo: '완전 부정이 아니라 선 긋는 느낌.' },
          { jp: 'この 仕事は 大変な 一方で、やりがいも あります', roma: 'kono shigoto wa taihen na ippou de, yarigai mo arimasu', ko: '이 일은 힘든 한편 보람도 있어요', memo: '〜一方で = 한편으로는.' },
          { jp: '彼は 怒っているように 見えるけれど、本当は 心配しているだけかもしれません', roma: 'kare wa okotte iru you ni mieru keredo, hontou wa shinpai shite iru dake kamo shiremasen', ko: '그는 화난 것처럼 보이지만 사실은 걱정하고 있을 뿐일지도 몰라요', memo: '겉보기와 실제 감정이 다를 때.' },
          { jp: '雨の せいで 電車が 遅れているらしいです', roma: 'ame no sei de densha ga okurete iru rashii desu', ko: '비 때문인지 전철이 늦고 있는 것 같아요', memo: '〜せいで = ~탓에, らしい = 들은 정보를 전달.' },
          { jp: '練習した おかげで、前ほど 緊張せずに 話せました', roma: 'renshuu shita okage de, mae hodo kinchou sezu ni hanasemashita', ko: '연습한 덕분에 예전만큼 긴장하지 않고 말할 수 있었어요', memo: '좋은 결과의 이유 = おかげで.' }
        ],
        questions: [
          {
            question: '高いからといって、必ずしも 使いやすいわけでは ありません 의 뜻은?',
            choices: ['비싸다고 해서 반드시 쓰기 쉬운 것은 아니에요', '비싸면 무조건 쓰기 쉬워요', '싸니까 쓰기 어려워요', '가격은 전혀 중요하지 않아요'],
            answer: '비싸다고 해서 반드시 쓰기 쉬운 것은 아니에요',
            note: '〜からといって ... わけではない = 그렇다고 해서 꼭 그런 건 아니다.'
          },
          {
            question: '最近は 忙しいものの、前より 生活の リズムは 安定しています 의 뉘앙스로 맞는 것은?',
            choices: ['요즘 바쁘긴 하지만 전보다 생활 리듬은 안정됐어요', '요즘 안 바쁜데 생활 리듬이 무너졌어요', '예전보다 더 바빠서 아무것도 못 해요', '생활 리듬이 전혀 중요하지 않아요'],
            answer: '요즘 바쁘긴 하지만 전보다 생활 리듬은 안정됐어요',
            note: '〜ものの = ~이기는 하지만.'
          },
          {
            question: '日本語は 毎日 勉強しているからといって、すぐに 上達するとは 限らない 의 뜻은?',
            choices: ['매일 공부한다고 해서 곧바로 느는 것은 아니다', '매일 공부하면 반드시 바로 는다', '공부하지 않아도 실력은 는다', '일본어는 재능만 있으면 된다'],
            answer: '매일 공부한다고 해서 곧바로 느는 것은 아니다',
            note: '〜とは限らない = 반드시 ~인 것은 아니다.'
          },
          {
            question: '忘れないうちに メモしておいたほうがいい 의 뜻은?',
            choices: ['잊기 전에 메모해 두는 게 좋아요', '메모하지 않는 편이 좋아요', '잊어버린 뒤에 메모해요', '메모는 남이 대신해 줘야 해요'],
            answer: '잊기 전에 메모해 두는 게 좋아요',
            note: '〜うちに = ~하는 동안 / ~이기 전에.'
          },
          {
            question: '彼は 怒っているように 見えるけれど、本当は 心配しているだけかもしれない 의 의미는?',
            choices: ['화난 것처럼 보이지만 사실 걱정하는 것일 수도 있다', '정말 화가 나서 아무 말도 못 한다', '걱정은 안 하고 그냥 피곤하다', '전혀 감정이 없는 사람이다'],
            answer: '화난 것처럼 보이지만 사실 걱정하는 것일 수도 있다',
            note: 'ように見える = ~처럼 보이다, だけかもしれない = 단지 ~일지도.'
          },
          {
            question: '体調が 悪いわけでは ないが、今日は 家で ゆっくりしたい 의 느낌으로 가장 가까운 것은?',
            choices: ['아픈 건 아닌데 오늘은 집에서 쉬고 싶다', '몸이 너무 아파서 병원에 가야 한다', '건강하니까 밖에서 놀고 싶다', '아프진 않지만 일하러 가야만 한다'],
            answer: '아픈 건 아닌데 오늘은 집에서 쉬고 싶다',
            note: '〜わけではない = 꼭 ~라는 건 아니다 / 완전 부정은 아님.'
          },
          {
            question: 'この 仕事は 大変な 一方で、やりがいも あります 의 뜻은?',
            choices: ['이 일은 힘들지만 보람도 있어요', '이 일은 쉽고 보람도 없어요', '힘들기만 하고 장점은 없어요', '보람이 있으니 전혀 힘들지 않아요'],
            answer: '이 일은 힘들지만 보람도 있어요',
            note: '〜一方で = 한편으로는.'
          },
          {
            question: '時間に 余裕が あるうちに、必要な 資料を まとめておくことに しています 의 뜻은?',
            choices: ['시간 여유 있을 때 자료를 미리 정리해 두려고 해요', '시간이 없을 때 즉흥적으로 처리해요', '자료를 절대 미리 준비하지 않아요', '자료 정리는 남에게 맡겨요'],
            answer: '시간 여유 있을 때 자료를 미리 정리해 두려고 해요',
            note: '〜ておく = 미리 해 두다, ことにしている = 그렇게 하기로 정해 두다.'
          },
          {
            question: '雨の せいで 電車が 遅れているらしいです 의 뜻은?',
            choices: ['비 때문에 전철이 늦는 것 같다고 해요', '전철이 늦어서 비가 오는 것 같아요', '비가 와도 전철은 절대 안 늦어요', '비 소문을 전철이 냈어요'],
            answer: '비 때문에 전철이 늦는 것 같다고 해요',
            note: '〜せいで = ~탓에, らしいです = 들은 정보 전달.'
          },
          {
            question: '日本に 来るたびに、新しい 言い方を 覚えます 의 뜻은?',
            choices: ['일본에 올 때마다 새로운 표현을 배워요', '일본에 처음 왔을 때만 배웠어요', '일본에 갈수록 표현을 잊어요', '표현보다 문법은 필요 없어요'],
            answer: '일본에 올 때마다 새로운 표현을 배워요',
            note: '〜たびに = ~할 때마다.'
          },
          {
            question: 'まだ 若いからといって、無理を しすぎるのは よくない 의 뜻은?',
            choices: ['젊다고 해서 너무 무리하는 건 좋지 않다', '젊으면 무조건 무리해도 괜찮다', '나이가 들면 운동하면 안 된다', '무리는 할수록 좋은 습관이다'],
            answer: '젊다고 해서 너무 무리하는 건 좋지 않다',
            note: '〜からといって = 그렇다고 해서.'
          },
          {
            question: '練習した おかげで、前ほど 緊張せずに 話せました 의 뜻은?',
            choices: ['연습한 덕분에 예전만큼 긴장하지 않고 말했어요', '연습했는데 더 긴장해서 말 못 했어요', '연습과 상관없이 그냥 운이 좋았어요', '긴장했지만 연습은 전혀 안 했어요'],
            answer: '연습한 덕분에 예전만큼 긴장하지 않고 말했어요',
            note: 'おかげで = 좋은 결과의 원인.'
          }
        ]
      }
    };

    const gamePairsChallenge = [

      { jp: 'いただきます', ko: '잘 먹겠습니다' },
      { jp: 'おつかれさま', ko: '수고했어' },
      { jp: 'だいじょうぶ', ko: '괜찮아' },
      { jp: 'かわいい', ko: '귀여워' },
      { jp: 'いくらですか', ko: '얼마예요?' },
      { jp: 'どこ', ko: '어디' },
      { jp: 'でんしゃ', ko: '전철' },
      { jp: 'またね', ko: '또 보자' },
      { jp: 'もういちど', ko: '한 번 더' },
      { jp: 'おいしい', ko: '맛있다' }
    ];

    const mascotLines = [
      '오늘은 귀엽게 시작해서 살짝 진지하게 끝내는 날.',
      '조금 어렵다고? 좋아. 그럼 더 재밌어지지.',
      '맞히는 맛이 있어야 공부도 계속 하게 되더라.',
      '헷갈린 거 체크해두면 그게 나중에 제일 강해짐.',
      '도전 모드인데도 잘하고 있네. 은근 잘 맞는다.'
    ];

    const storageKey = 'nihongo-yumyum-v4';
    const todayKey = new Date().toISOString().slice(0, 10);

    const defaultState = {
      xp: 0,
      coins: 0,
      correct: 0,
      streak: 1,
      lastStudyDate: todayKey,
      difficulty: 'challenge',
      quizTier: 'n4',
      kanaMode: 'hira',
      kanaIndex: 0,
      kanaSeenToday: 0,
      quizIndex: 0,
      quizSolvedToday: 0,
      gamePlayedToday: 0,
      bestTimeEasy: null,
      bestTimeChallenge: null,
      dailyDone: {
        cards: false,
        quiz: false,
        game: false
      }
    };

    let state = loadState();
    let currentKanaDeck = getKanaDeck();
    let currentQuizOrder = shuffle([...getQuizPool()]);
    let currentQuiz = currentQuizOrder[state.quizIndex % currentQuizOrder.length];
    let memoryDeck = [];
    let revealedMemory = [];
    let matchedCount = 0;
    let lockMemory = false;
    let deferredPrompt = null;
    let gameTimerInterval = null;
    let gameStartTime = null;
    let currentPairsCount = 6;

    const el = (id) => document.getElementById(id);
    const tabs = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.section');
    const difficultyButtons = document.querySelectorAll('[data-difficulty]');
    const quizTierButtons = document.querySelectorAll('[data-quiz-tier]');

    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        const merged = { ...defaultState, ...(saved || {}) };
        merged.dailyDone = { ...defaultState.dailyDone, ...((saved || {}).dailyDone || {}) };
        if (merged.lastStudyDate !== todayKey) {
          const diff = dateDiffDays(merged.lastStudyDate, todayKey);
          merged.streak = diff === 1 ? (merged.streak || 1) + 1 : 1;
          merged.lastStudyDate = todayKey;
          merged.kanaSeenToday = 0;
          merged.quizSolvedToday = 0;
          merged.gamePlayedToday = 0;
          merged.dailyDone = { cards: false, quiz: false, game: false };
        }
        if (!['easy', 'challenge'].includes(merged.difficulty)) merged.difficulty = 'challenge';
        const tierMap = {
          beginner: 'n5',
          intermediate: 'n4',
          advanced: 'n3',
          n5: 'n5',
          n4: 'n4',
          n3: 'n3'
        };
        merged.quizTier = tierMap[merged.quizTier] || (merged.difficulty === 'challenge' ? 'n4' : 'n5');
        if (!['hira', 'kata', 'mix'].includes(merged.kanaMode)) merged.kanaMode = 'hira';
        if (merged.difficulty === 'easy' && merged.kanaMode === 'mix') merged.kanaMode = 'hira';
        return merged;
      } catch {
        return { ...defaultState };
      }
    }

    function saveState() {
      localStorage.setItem(storageKey, JSON.stringify(state));
    }

    function dateDiffDays(a, b) {
      const da = new Date(a + 'T00:00:00');
      const db = new Date(b + 'T00:00:00');
      return Math.round((db - da) / 86400000);
    }

    function levelInfo(xp) {
      const level = Math.floor(xp / 100) + 1;
      const current = xp % 100;
      return { level, current, needed: 100 };
    }

    function getDailyTargets() {
      return state.difficulty === 'challenge'
        ? { cards: 8, quiz: 4, game: 1 }
        : { cards: 5, quiz: 3, game: 1 };
    }

    function getQuizTierConfig() {
      return quizTierData[state.quizTier] || quizTierData.n4;
    }

    function getPhrasePool() {
      return getQuizTierConfig().phrases;
    }

    function getQuizPool() {
      return getQuizTierConfig().questions;
    }

    function getKanaDeck() {
      const easyMode = state.difficulty === 'easy';
      const mode = easyMode && state.kanaMode === 'mix' ? 'hira' : state.kanaMode;
      if (mode === 'hira') return [...(easyMode ? kanaBaseHira : kanaChallengeHira)];
      if (mode === 'kata') return [...(easyMode ? kanaBaseKata : kanaChallengeKata)];
      return shuffle([
        ...shuffle([...kanaChallengeHira]).slice(0, 12),
        ...shuffle([...kanaChallengeKata]).slice(0, 12)
      ]);
    }

    function getBestTimeKey() {
      return state.difficulty === 'challenge' ? 'bestTimeChallenge' : 'bestTimeEasy';
    }

    function awardXP(amount, coin = 0, correct = 0) {
      const before = levelInfo(state.xp).level;
      state.xp += amount;
      state.coins += coin;
      state.correct += correct;
      const after = levelInfo(state.xp).level;
      if (after > before) {
        beep(880, 0.08);
        setMascotLine(`레벨 ${after} 됐어. 이제 슬슬 일본어한테 안 밀림.`);
      }
      saveState();
      renderStats();
      renderMissions();
    }

    function setMascotLine(text) {
      el('mascotBubble').textContent = text;
    }

    function formatTime(sec) {
      if (sec == null || !Number.isFinite(sec)) return '--:--';
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(Math.floor(sec % 60)).padStart(2, '0');
      return `${m}:${s}`;
    }

    function renderDifficultyButtons() {
      difficultyButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
      });
      el('modeLabel').textContent = `현재: ${state.difficulty === 'challenge' ? '도전 모드' : '기본 모드'}`;
    }

    function renderQuizTierButtons() {
      const config = getQuizTierConfig();
      quizTierButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.quizTier === state.quizTier);
      });
      if (el('quizLevelBadge')) el('quizLevelBadge').textContent = `현재: ${config.label}`;
      if (el('quizRewardBadge')) el('quizRewardBadge').textContent = `정답 +${config.rewardCorrect}XP`;
    }

    function renderStats() {
      const lv = levelInfo(state.xp);
      el('levelValue').textContent = lv.level;
      el('xpValue').textContent = `${lv.current} / ${lv.needed}`;
      el('streakValue').textContent = `${state.streak}일`;
      el('coinValue').textContent = state.coins;
      el('correctValue').textContent = state.correct;
      el('levelBar').style.width = `${(lv.current / lv.needed) * 100}%`;

      const daily = getPhrasePool()[new Date().getDate() % getPhrasePool().length];
      el('dailyPhraseJp').textContent = daily.jp;
      el('dailyPhraseKo').textContent = daily.ko;
      el('dailyPhraseRoma').textContent = daily.roma;
      el('bestBadge').textContent = `베스트 ${formatTime(state[getBestTimeKey()])}`;
      renderDifficultyButtons();
      renderQuizTierButtons();
    }

    function renderMissions() {
      const targets = getDailyTargets();
      const missions = [
        {
          id: 'cards',
          done: state.dailyDone.cards,
          title: `글자 카드 ${targets.cards}개 보기`,
          desc: `${Math.min(state.kanaSeenToday, targets.cards)} / ${targets.cards} 진행 중`
        },
        {
          id: 'quiz',
          done: state.dailyDone.quiz,
          title: `퀴즈 ${targets.quiz}문제 맞히기`,
          desc: `${Math.min(state.quizSolvedToday, targets.quiz)} / ${targets.quiz} 진행 중`
        },
        {
          id: 'game',
          done: state.dailyDone.game,
          title: '매칭 게임 1판 끝내기',
          desc: `${Math.min(state.gamePlayedToday, 1)} / 1 진행 중`
        }
      ];

      const doneCount = missions.filter(m => m.done).length;
      el('dailyTag').textContent = `${doneCount} / 3 완료`;
      el('missionList').innerHTML = missions.map(m => `
        <div class="mission ${m.done ? 'done' : ''}">
          <div class="mission-check">${m.done ? '✓' : '•'}</div>
          <div>
            <strong>${m.title}</strong>
            <small>${m.desc}</small>
          </div>
          <div class="badge">${m.done ? '완료' : '진행중'}</div>
        </div>
      `).join('');
    }

    function updateDailyMission(type) {
      const targets = getDailyTargets();
      if (type === 'cards' && state.kanaSeenToday >= targets.cards && !state.dailyDone.cards) {
        state.dailyDone.cards = true;
        awardXP(state.difficulty === 'challenge' ? 28 : 20, 5);
        setMascotLine('글자 카드 미션 완료. 이제 눈치가 꽤 생겼어.');
      }
      if (type === 'quiz' && state.quizSolvedToday >= targets.quiz && !state.dailyDone.quiz) {
        state.dailyDone.quiz = true;
        awardXP(state.difficulty === 'challenge' ? 32 : 25, 8);
        setMascotLine('퀴즈 미션 완료. 표현 감 꽤 올라왔는데?');
      }
      if (type === 'game' && state.gamePlayedToday >= 1 && !state.dailyDone.game) {
        state.dailyDone.game = true;
        awardXP(state.difficulty === 'challenge' ? 35 : 25, 8);
        setMascotLine('매칭 미션 완료. 오늘 머리 잘 도네.');
      }
      saveState();
      renderMissions();
    }

    function showTab(id) {
      sections.forEach(sec => sec.classList.toggle('active', sec.id === id));
      tabs.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === id));
      if (id === 'home') setMascotLine(mascotLines[Math.floor(Math.random() * mascotLines.length)]);
    }

    tabs.forEach(btn => btn.addEventListener('click', () => showTab(btn.dataset.tab)));
    document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => showTab(btn.dataset.go)));

    quizTierButtons.forEach(btn => btn.addEventListener('click', () => {
      const nextTier = btn.dataset.quizTier;
      if (state.quizTier === nextTier) return;
      state.quizTier = nextTier;
      state.quizIndex = 0;
      currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderStats();
      renderQuiz();
      renderPhraseList();
      const levelLine = {
        n5: 'N5로 바꿨어. 기본기 확인하는 느낌으로 가볍게 조진다.',
        n4: 'N4로 올렸어. 이제 이유랑 추측도 섞여서 꽤 공부하는 맛 남.',
        n3: 'N3로 올렸어. 이제 뉘앙스 싸움 들어간다.'
      };
      setMascotLine(levelLine[nextTier]);
    }));

    difficultyButtons.forEach(btn => btn.addEventListener('click', () => {
      const next = btn.dataset.difficulty;
      if (state.difficulty === next) return;
      state.difficulty = next;
      if (state.difficulty === 'easy' && state.kanaMode === 'mix') state.kanaMode = 'hira';
      state.kanaIndex = 0;
      state.quizIndex = 0;
      currentKanaDeck = getKanaDeck();
      currentQuizOrder = shuffle([...getQuizPool()]);
      clearGameTimer();
      buildMemoryGame();
      saveState();
      renderAll();
      setMascotLine(state.difficulty === 'challenge'
        ? '좋아. 도전 모드로 올렸어. 이제 살짝 매워짐.'
        : '기본 모드로 내렸어. 템포 편하게 가자.');
    }));

    function renderKana() {
      currentKanaDeck = getKanaDeck();
      const entry = currentKanaDeck[state.kanaIndex % currentKanaDeck.length];
      const isChallenge = state.difficulty === 'challenge';
      const labels = {
        hira: isChallenge ? '도전 히라가나 스프린트' : '히라가나 스프린트',
        kata: isChallenge ? '도전 가타카나 스프린트' : '가타카나 스프린트',
        mix: '혼합 카나 스프린트'
      };
      const buttonLabels = {
        hira: '지금: 히라가나',
        kata: '지금: 가타카나',
        mix: '지금: 혼합 덱'
      };
      el('kanaModeLabel').textContent = labels[state.kanaMode];
      el('toggleSetBtn').textContent = buttonLabels[state.kanaMode];
      el('kanaCounter').textContent = `${(state.kanaIndex % currentKanaDeck.length) + 1} / ${currentKanaDeck.length}`;
      el('kanaSymbol').textContent = entry.kana;
      el('kanaRomaji').textContent = entry.romaji;
      el('kanaMeaning').textContent = entry.meaning;
      el('kanaGuide').textContent = isChallenge
        ? '도전 모드면 비슷한 글자, 탁음/반탁음, 가끔은 혼합 덱까지 섞여 나와.'
        : '기본 모드에서는 익숙해지기 좋은 기본 카나 위주로 나와.';
      el('easyBtn').textContent = isChallenge ? '맞혔어 +18XP' : '쉬웠어 +15XP';
      el('hardBtn').textContent = isChallenge ? '헷갈렸어 +10XP' : '헷갈렸어 +8XP';
      el('kanaReveal').classList.add('hidden');
      el('revealBtn').classList.remove('hide');
      el('easyBtn').classList.add('hide');
      el('hardBtn').classList.add('hide');
      renderKanaTips();
    }

    function renderKanaTips() {
      const tips = state.difficulty === 'challenge'
        ? [
            'ぬ / め / ね / れ 같은 <strong>비슷한 곡선 글자</strong>는 한 세트로 묶어서 보면 빨라.',
            'が / ぱ 같이 점과 동그라미가 붙으면 <strong>소리도 같이 바뀐다</strong>고 같이 외워.',
            'きゃ / しゅ / ちょ 같은 건 두 글자로 보지 말고 <strong>한 번에 한 덩어리</strong>로 읽어.'
          ]
        : [
            '히라가나는 <strong>부드러운 필기체 느낌</strong>, 가타카나는 <strong>각진 느낌</strong>으로 보면 빨리 구분돼.',
            '정답 보기 전에 꼭 한 번 소리 내서 읽어봐. 입으로 하면 기억이 훨씬 오래 감.',
            '헷갈리는 글자는 스샷 찍듯이 모양을 통째로 기억해도 의외로 잘 외워져.'
          ];
      el('kanaTips').innerHTML = tips.map(text => `<div class="tip">${text}</div>`).join('');
    }

    el('revealBtn').addEventListener('click', () => {
      el('kanaReveal').classList.remove('hidden');
      el('revealBtn').classList.add('hide');
      el('easyBtn').classList.remove('hide');
      el('hardBtn').classList.remove('hide');
      beep(660, 0.05);
    });

    function finishKana(amount, line) {
      state.kanaSeenToday += 1;
      awardXP(amount, state.difficulty === 'challenge' ? 3 : 2);
      updateDailyMission('cards');
      setMascotLine(line);
      saveState();
      nextKana();
    }

    el('easyBtn').addEventListener('click', () => finishKana(
      state.difficulty === 'challenge' ? 18 : 15,
      '오 좋다. 이 카나는 이제 거의 네 편.'
    ));

    el('hardBtn').addEventListener('click', () => finishKana(
      state.difficulty === 'challenge' ? 10 : 8,
      '헷갈리는 것도 정상. 지금 기억 흔적 남는 중.'
    ));

    function nextKana() {
      state.kanaIndex = (state.kanaIndex + 1) % currentKanaDeck.length;
      saveState();
      renderKana();
    }

    el('nextKanaBtn').addEventListener('click', () => {
      setMascotLine('다음 카드 가자. 템포 안 끊는 게 중요함.');
      nextKana();
    });

    el('toggleSetBtn').addEventListener('click', () => {
      const order = state.difficulty === 'challenge' ? ['hira', 'kata', 'mix'] : ['hira', 'kata'];
      const idx = order.indexOf(state.kanaMode);
      state.kanaMode = order[(idx + 1) % order.length];
      state.kanaIndex = 0;
      currentKanaDeck = getKanaDeck();
      saveState();
      renderKana();
      const line = state.kanaMode === 'mix'
        ? '혼합 덱으로 바꿨어. 이제 진짜 집중 좀 해야 됨.'
        : state.kanaMode === 'hira'
          ? '히라가나로 왔어.'
          : '가타카나 모드로 바꿨다. 각진 애들 나옴.';
      setMascotLine(line);
    });

    el('shuffleKanaBtn').addEventListener('click', () => {
      currentKanaDeck = shuffle([...getKanaDeck()]);
      state.kanaIndex = 0;
      renderKanaFromDeck(currentKanaDeck);
      saveState();
      setMascotLine('카드 섞었어. 이제 기억 말고 실력으로 간다.');
    });

    function renderKanaFromDeck(deck) {
      currentKanaDeck = deck;
      const entry = currentKanaDeck[state.kanaIndex % currentKanaDeck.length];
      const isChallenge = state.difficulty === 'challenge';
      el('kanaModeLabel').textContent = {
        hira: isChallenge ? '도전 히라가나 스프린트' : '히라가나 스프린트',
        kata: isChallenge ? '도전 가타카나 스프린트' : '가타카나 스프린트',
        mix: '혼합 카나 스프린트'
      }[state.kanaMode];
      el('toggleSetBtn').textContent = { hira: '지금: 히라가나', kata: '지금: 가타카나', mix: '지금: 혼합 덱' }[state.kanaMode];
      el('kanaCounter').textContent = `${(state.kanaIndex % currentKanaDeck.length) + 1} / ${currentKanaDeck.length}`;
      el('kanaSymbol').textContent = entry.kana;
      el('kanaRomaji').textContent = entry.romaji;
      el('kanaMeaning').textContent = entry.meaning;
      el('kanaReveal').classList.add('hidden');
      el('revealBtn').classList.remove('hide');
      el('easyBtn').classList.add('hide');
      el('hardBtn').classList.add('hide');
      renderKanaTips();
    }

    function renderQuiz() {
      if (!currentQuizOrder.length) {
        currentQuizOrder = shuffle([...getQuizPool()]);
      }
      const config = getQuizTierConfig();
      currentQuiz = currentQuizOrder[state.quizIndex % currentQuizOrder.length];
      el('quizCounter').textContent = `${(state.quizIndex % currentQuizOrder.length) + 1}문제째`;
      el('quizGuide').textContent = `${config.guide} 전체 모드와 별개로 여기만 따로 조절 가능해.`;
      el('quizQuestion').textContent = currentQuiz.question;
      el('quizFeedback').textContent = '준비 완료. 정답 하나 눌러봐.';
      el('quizOptions').innerHTML = '';
      renderQuizTierButtons();
      shuffle([...currentQuiz.choices]).forEach(choice => {
        const button = document.createElement('button');
        button.className = 'btn btn-soft';
        button.textContent = choice;
        button.addEventListener('click', () => answerQuiz(choice));
        el('quizOptions').appendChild(button);
      });
      renderPhraseList();
    }

    function answerQuiz(choice) {
      const config = getQuizTierConfig();
      const correct = choice === currentQuiz.answer;
      const buttons = [...el('quizOptions').querySelectorAll('button')];
      buttons.forEach(btn => btn.disabled = true);
      if (correct) {
        el('quizFeedback').textContent = `정답. ${currentQuiz.note}`;
        awardXP(config.rewardCorrect, state.difficulty === 'challenge' ? 5 : 4, 1);
        state.quizSolvedToday += 1;
        updateDailyMission('quiz');
        setMascotLine(
          state.quizTier === 'n3'
            ? '오, 이건 좀 꼬였는데 잘 맞혔네. 꽤 한다.'
            : state.quizTier === 'n4'
              ? '좋아. 이제 초보 구간은 거의 지난 느낌이야.'
              : '좋아. 기본기는 꽤 안정적이네.'
        );
        beep(720, 0.06);
      } else {
        el('quizFeedback').textContent = `아깝다. 정답은 “${currentQuiz.answer}”. ${currentQuiz.note}`;
        awardXP(config.rewardWrong, 1, 0);
        setMascotLine(
          state.quizTier === 'n3'
            ? 'N3는 원래 좀 꼬여 있어. 틀리면서 감 잡는 구간이야.'
            : '괜찮아. 지금 헷갈린 포인트 찾은 거라 오히려 이득.'
        );
        beep(330, 0.08);
      }
      saveState();
    }

    el('nextQuizBtn').addEventListener('click', () => {
      state.quizIndex = (state.quizIndex + 1) % currentQuizOrder.length;
      if (state.quizIndex === 0) currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderQuiz();
    });

    el('restartQuizBtn').addEventListener('click', () => {
      state.quizIndex = 0;
      currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderQuiz();
      setMascotLine(`${getQuizTierConfig().label} 퀴즈 다시 시작. 이번엔 더 많이 맞힐 듯.`);
    });

    function renderPhraseList() {
      const config = getQuizTierConfig();
      el('phraseList').innerHTML = config.phrases.map(item => `
        <div class="tip"><strong>${item.jp}</strong> <span style="color:var(--sub)">(${item.roma})</span><br>${item.ko}<br><small style="color:var(--sub)">${item.memo}</small></div>
      `).join('');
    }

    function clearGameTimer() {
      if (gameTimerInterval) {
        clearInterval(gameTimerInterval);
        gameTimerInterval = null;
      }
    }

    function startGameTimer() {
      clearGameTimer();
      gameStartTime = Date.now();
      el('timerBadge').textContent = '⏱ 00:00';
      gameTimerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameStartTime) / 1000);
        el('timerBadge').textContent = `⏱ ${formatTime(elapsed)}`;
      }, 1000);
    }

    function finishGameTimer() {
      clearGameTimer();
      return Math.floor((Date.now() - gameStartTime) / 1000);
    }

    function renderGameMeta() {
      const isChallenge = state.difficulty === 'challenge';
      el('gameModeBadge').textContent = isChallenge ? '도전 모드 · 단어 ↔ 뜻' : '기본 모드 · 카나 ↔ 로마자';
      el('gameGuide').textContent = isChallenge
        ? '도전 모드면 일본어 단어와 한국어 뜻을 짝지어야 돼. 기억력 테스트 시작.'
        : '기본 모드면 같은 발음의 카나와 로마자를 맞춰봐.';
      const tips = isChallenge
        ? [
            '일본어 단어를 보면 먼저 <strong>뜻</strong>이 떠오르는지 확인해.',
            '한 판 8쌍이라 살짝 길어. 대신 끝내면 보상도 더 큼.',
            '빨리 끝낼수록 베스트 기록 갱신됨. 은근 승부욕 자극함.'
          ]
        : [
            '카드 두 장을 기억하면서 <strong>소리</strong>를 연결해.',
            '기본 모드는 6쌍이라 가볍게 돌리기 좋다.',
            '몇 판 하다 보면 카나-로마자 연결이 꽤 빨라져.'
          ];
      el('gameTips').innerHTML = tips.map(text => `<div class="tip">${text}</div>`).join('');
      el('bestBadge').textContent = `베스트 ${formatTime(state[getBestTimeKey()])}`;
    }

    function buildMemoryGame() {
      const cards = [];
      const isChallenge = state.difficulty === 'challenge';
      if (isChallenge) {
        currentPairsCount = 8;
        const picks = shuffle([...gamePairsChallenge]).slice(0, currentPairsCount);
        picks.forEach(item => {
          cards.push({ id: cryptoRandom(), pair: item.jp, label: item.jp, hint: '일본어' });
          cards.push({ id: cryptoRandom(), pair: item.jp, label: item.ko, hint: '뜻' });
        });
      } else {
        currentPairsCount = 6;
        const picks = shuffle([...kanaBaseHira]).slice(0, currentPairsCount);
        picks.forEach(item => {
          cards.push({ id: cryptoRandom(), pair: item.romaji, label: item.kana, hint: item.romaji });
          cards.push({ id: cryptoRandom(), pair: item.romaji, label: item.romaji, hint: '로마자' });
        });
      }
      memoryDeck = shuffle(cards);
      revealedMemory = [];
      matchedCount = 0;
      lockMemory = false;
      renderGameMeta();
      renderMemory();
      startGameTimer();
    }

    function renderMemory() {
      el('memoryGrid').innerHTML = '';
      el('matchStatus').textContent = `${matchedCount} / ${currentPairsCount} 매치`;
      memoryDeck.forEach(card => {
        const button = document.createElement('button');
        button.className = 'memory-card';
        if (card.revealed) button.classList.add('revealed');
        if (card.matched) button.classList.add('matched');
        button.innerHTML = `<div class="front">${card.label}<small>${card.hint}</small></div>`;
        button.addEventListener('click', () => flipCard(card.id));
        el('memoryGrid').appendChild(button);
      });
    }

    function flipCard(id) {
      if (lockMemory) return;
      const card = memoryDeck.find(c => c.id === id);
      if (!card || card.matched || card.revealed) return;
      card.revealed = true;
      revealedMemory.push(card);
      beep(580, 0.04);
      renderMemory();

      if (revealedMemory.length === 2) {
        lockMemory = true;
        const [a, b] = revealedMemory;
        const isMatch = a.pair === b.pair && a.id !== b.id;
        setTimeout(() => {
          if (isMatch) {
            a.matched = true;
            b.matched = true;
            matchedCount += 1;
            if (matchedCount >= currentPairsCount) {
              const elapsed = finishGameTimer();
              const baseXP = state.difficulty === 'challenge' ? 55 : 40;
              const bonusXP = state.difficulty === 'challenge' && elapsed <= 45 ? 10 : 0;
              awardXP(baseXP + bonusXP, state.difficulty === 'challenge' ? 20 : 15);
              state.gamePlayedToday += 1;
              const bestKey = getBestTimeKey();
              if (state[bestKey] == null || elapsed < state[bestKey]) state[bestKey] = elapsed;
              updateDailyMission('game');
              setMascotLine(bonusXP
                ? `클리어. ${formatTime(elapsed)}라 보너스까지 챙겼네.`
                : `클리어. ${formatTime(elapsed)} 걸렸어. 꽤 잘했는데?`);
              beep(900, 0.12);
              renderStats();
              renderGameMeta();
            } else {
              setMascotLine('매치 성공. 방금 그 기억 그대로 밀고 가자.');
            }
          } else {
            a.revealed = false;
            b.revealed = false;
            setMascotLine('아깝다. 그래도 방금 본 거라 다음엔 맞춤.');
          }
          revealedMemory = [];
          lockMemory = false;
          renderMemory();
          saveState();
        }, 650);
      }
    }

    el('newGameBtn').addEventListener('click', () => {
      buildMemoryGame();
      setMascotLine('새 판 깔았어. 이번엔 좀 더 빨리 해보자.');
    });

    el('resetDataBtn').addEventListener('click', () => {
      if (!confirm('진행도를 정말 리셋할까?')) return;
      clearGameTimer();
      localStorage.removeItem(storageKey);
      state = loadState();
      currentKanaDeck = getKanaDeck();
      currentQuizOrder = shuffle([...getQuizPool()]);
      buildMemoryGame();
      renderAll();
      setMascotLine('초기화 완료. 다시 처음부터 귀엽게 시작하자.');
    });

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function cryptoRandom() {
      return Math.random().toString(36).slice(2) + Date.now().toString(36).slice(-4);
    }

    function beep(freq = 660, duration = 0.05) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
        oscillator.start();
        oscillator.stop(ctx.currentTime + duration);
      } catch {}
    }

    function renderAll() {
      renderStats();
      renderMissions();
      renderKana();
      renderQuiz();
      renderPhraseList();
      renderGameMeta();
      renderMemory();
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      el('installBtn').textContent = '앱으로 설치';
    });

    el('installBtn').addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        setMascotLine('iPhone이면 공유 버튼 눌러서 홈 화면에 추가하면 돼.');
      }
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    buildMemoryGame();
    renderAll();
  