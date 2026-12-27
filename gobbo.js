

function genSequence() {

    let sequence = [];

    const possession = ["'s mom", "'s mug", "'s wallet", "'s treasure"];
    const adjective = [" happy", " sad", " full", " empty", " slow", " fast", " hight", " low", " early", " late"];
    const transVerb = [" ran over", " killed", " fed", " loves", " cherishes", " saw"];
    const intransVerb = [" ran", " jumped", " tooted", " brushed teeth", " swabbed deck"];
    const object = [" you", " friend", " mudcrab", " enemy"];


    function check() {
        return Math.floor(Math.random()*2);
    }
    function select(arr) {
        sequence.unshift(arr[Math.floor(Math.random()*(arr.legnth))]);
    }

    

    console.log(`Gobbo` + sequence.toString() + ".");
}

genSequence();