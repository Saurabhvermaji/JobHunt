// ls-share-icon js code
const LsShareIcon = document.getElementById('ls-share-icon');
const SocialIconSection = document.getElementById('Social-icons-section');
const CrossIcon = document.getElementById('cross-icon');

LsShareIcon.addEventListener('click', () => {
    SocialIconSection.style.display = 'flex'
})

CrossIcon.addEventListener('click', () => {
    SocialIconSection.style.display = 'none'
})

// ss-ShareIcon js code
const SsShareIcon = document.getElementById('ss-share-icon');
const SsSocialIconSection = document.getElementById('ss-Social-icons-section');
const SsCrossIcon = document.getElementById('ss-cross-icon');

SsShareIcon.addEventListener('click', () => {
    console.log('SsShareIcon clicked')
    SsSocialIconSection.style.display = 'flex'
})

SsCrossIcon.addEventListener('click', () => {
    SsSocialIconSection.style.display = 'none'
})

// sidebar js code
const menuIcon = document.getElementById("menu-toggle-icon");
const sidebar = document.getElementById("sidebar");
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
const closeIcon = document.getElementById('close-sidebar-icon');

menuIcon.addEventListener('click', () => {
    closeIcon.style.display = 'block';
    menuIcon.style.display = 'none';
    sidebar.classList.add('active');
});

closeIcon.addEventListener('click', () => {
    closeIcon.style.display = 'none';
    menuIcon.style.display = 'block';
    sidebar.classList.remove('active');
});

dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault(); // Stops the browser from navigating to # or whatever the address
        const content = toggle.nextElementSibling;
        content.classList.toggle('active');
    });
});



// stats-section section js code 
const counters = document.querySelectorAll('.count');
let hasCounted = false;  // flag to prevent re-running

function runCountUp() {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 400;  // smaller increment for slower speed

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 10);  // increase delay to 5ms
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}


const statsSection = document.getElementById('stats-section');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasCounted) {
            runCountUp();
            hasCounted = true;  // so it runs only once
            observer.unobserve(statsSection);
        }
    });
}, {
    threshold: 0.1 // 50% of the section should be visible to trigger
});

observer.observe(statsSection);


// faq section js code 
const questions = document.querySelectorAll('.faq-question');

questions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isOpen = answer.classList.contains('open');

        // Closing all
        document.querySelectorAll('.faq-answer').forEach(ans => {
            ans.classList.remove('open');
            ans.previousElementSibling.setAttribute('data-sign', '+');
        });

        // Toggling current
        if (!isOpen) {
            answer.classList.add('open');
            question.setAttribute('data-sign', '-');
        }
    });
});



