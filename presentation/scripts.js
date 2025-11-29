document.addEventListener('DOMContentLoaded', function(){
  // fade-in sequence
  document.querySelectorAll('.card, .section').forEach((el, i)=>{
    el.style.opacity = 0;
    el.style.transform = 'translateY(14px)';
    setTimeout(()=>{
      el.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.2,.9,.3,1)';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 120 * i);
  });
  // smooth internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({behavior:'smooth'});
    });
  });
});

function handleContact(e){
  e.preventDefault();
  var name = document.getElementById('cname').value;
  var email = document.getElementById('cemail').value;
  var msg = document.getElementById('cmessage').value;
  var subj = encodeURIComponent('Portfolio contact from ' + name);
  var body = encodeURIComponent(msg + '\\n\\nContact: ' + email);
  window.location.href = 'mailto:tresor.nitcheu@example.com?subject=' + subj + '&body=' + body;
}
