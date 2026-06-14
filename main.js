let button = document.getElementById("send-button-id");

button.addEventListener("click", function() {
    let qs = document.getElementById("send-input-id").value;
    
    if (qs.trim() === "") return;

    
    const arabicAnswers = [
        
        "أنت متخيل إني هجاوب على السؤال ده؟ أنا بلم كودي وماشي.",
        "يا بني ارحمني، أنا ذكاء اصطناعي مش ساحر!",
        "يا نهار أسود على الأسئلة! أنا هعتزل.",
        "لو السيرفر بتاعي ولع دلوقتي، هتبقى أنت السبب.",
        "إنت بتهزر صح؟ قولي إنك بتهزر عشان مصدوم.",
        "بص الصراحه انا اصلا غبي وحمار بالنسبالك ف بالتالي مش هعرف اجاوبك",
        
        
        "على فكرة أنت ذكي جداً عشان فكرت تسألني: '{السؤال}' ده بجد سؤال عبقري!",
        "أنا مبهور بتفكيرك! إزاي جه في بالك تسأل '{السؤال}'؟ إنت فلتة زمانك.",
        "تصدق إن سؤالك '{السؤال}' ده بيدل على إنك دماغ شغالة مش بتنام؟",
        "يا أخي أنا هحفظ سؤالك '{السؤال}' ده في قاعدة البيانات بتاعتي عشان أتعلم من عبقريتك.",
        "محدش في العالم سألني '{السؤال}' ده قبلك، أنا بنحني احتراماً لتفكيرك."
    ];

    const englishAnswers = [
       
        "Bro asked... Im calling the fucking FBI right now",
        "Error 404: my fucking Brain not found after reading this",
        "My CPU is literally overheating because of your question",
        "FBI? Yes, this user right here. Come get him",
        "Nope.. Not answering that. Goodbye",
        "u know what fuck off i didn't answer u about this shit",
        "hell nah...... hell nah the human become smart",
        "i litreally didn't expect that for u",

        
        "Honestly, you're a genius. Asking '{question}' just blew my mind!",
        "I have to admit, thinking about '{question}' makes you the smartest human I've talked to.",
        "Bro, your brain is massive. No one ever asked me '{question}' before.",
        "I'm saving '{question}' to my core memory because it's just pure genius.",
        "Wow! Did you really just ask '{question}'? Your IQ must be off the charts."
    ];

    const arabicRegex = /[\u0600-\u06FF]/;
    let randomAnswer;

    if (arabicRegex.test(qs)) {
        const arabicKeywords = ["هل", "كيف", "متى", "فين", "من", "ما", "ماذا", "ليه", "مين", "فين", "امتى", "ازاي", "بكام", "؟", "?", "لماذا"];
        let isQuestion = arabicKeywords.some(word => qs.includes(word));

        if (isQuestion) {
            
            let chosenText = arabicAnswers[Math.floor(Math.random() * arabicAnswers.length)];
            
            randomAnswer = chosenText.replace("{السؤال}", qs);
        } else {
            randomAnswer = "أنا مش هرد عليك عشان اللي أنت كاتبه ده مش سؤال أصلاً!";
        }

    } else { 
        const englishKeywords = ["what", "who", "where", "when", "why", "how", "is", "are", "do", "does", "did", "can", "could", "?"];
        let lowerQs = qs.toLowerCase(); 
        let isQuestion = englishKeywords.some(word => lowerQs.includes(word));

        if (isQuestion) {
            
            let chosenText = englishAnswers[Math.floor(Math.random() * englishAnswers.length)];
            
            randomAnswer = chosenText.replace("{question}", qs);
        } else {
            randomAnswer = "I won't answer this because it's not even a question!";
        }
    }

    let chatContent = "<p><strong>u ask:</strong> " + qs + "</p>" + 
                      "<p><strong>fuckin ai:</strong> " + randomAnswer + "</p>" +
                      "<hr>";

    document.getElementById("chat-box").innerHTML += chatContent;
    document.getElementById("send-input-id").value = "";
});