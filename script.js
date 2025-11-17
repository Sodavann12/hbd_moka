document.addEventListener('DOMContentLoaded', ()=>{
    const cakeBtn = document.getElementById('cakeBtn');
    if(cakeBtn){
        cakeBtn.addEventListener('click', ()=> location.href = 'gifts.html');
    }

    const applyBtn = document.getElementById('applyName');
    if(applyBtn){
        const nameInput = document.getElementById('nameInput');
        const nameInline = document.getElementById('nameInline');
        const nameDisplay = document.getElementById('nameDisplay');
        applyBtn.addEventListener('click', ()=>{
        const v = (nameInput.value||'*NAME*').trim();
        nameInline.textContent = v;
        if(nameDisplay) nameDisplay.textContent = v;
        localStorage.setItem('bday_name', v);
        });
    }

    const stored = localStorage.getItem('bday_name');
    if(stored){
        const ndisp = document.getElementById('nameDisplay');
        const ninline = document.getElementById('nameInline');
        if(ndisp) ndisp.textContent = stored;
        if(ninline) ninline.textContent = stored;
    }

    const playTune = document.getElementById('playTune');
    if(playTune){
        playTune.addEventListener('click', ()=>{
            
        // const ctx = new (window.AudioContext || window.webkitAudioContext)();
        // const now = ctx.currentTime;
        // const notes = [659,659,0,659,0,523,659,0,784];
        // let t = 0;
        // notes.forEach(f=>{
        //     const dur = 0.18;
        //     if(f>0){
        //     const o = ctx.createOscillator();
        //     const g = ctx.createGain();
        //     o.type='sine'; o.frequency.value=f;
        //     o.connect(g); g.connect(ctx.destination);
        //     g.gain.setValueAtTime(0.001, now+t);
        //     g.gain.exponentialRampToValueAtTime(0.15, now+t+0.01);
        //     g.gain.exponentialRampToValueAtTime(0.001, now+t+dur);
        //     o.start(now+t); o.stop(now+t+dur+0.02);
        //     }
        //     t+=dur;
        // });
        });
    }
});