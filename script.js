// TiShorts JavaScript

const videos = document.querySelectorAll("video");

// Auto play/pause videos when scrolling
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;
    
    if (entry.isIntersecting) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}, {
  threshold: 0.7
});

videos.forEach(video => {
  observer.observe(video);
});

// Pause or play when the video is tapped
videos.forEach(video => {
  video.addEventListener("click", () => {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });
});

// Like button
const likeButtons = document.querySelectorAll(".fa-heart");

likeButtons.forEach(button => {
  button.addEventListener("click", () => {
    
    const count = button.nextElementSibling;
    let likes = parseInt(count.textContent);
    
    if (!button.classList.contains("liked")) {
      likes++;
      count.textContent = likes;
      button.classList.add("liked");
      button.style.color = "#ff2d55";
    } else {
      likes--;
      count.textContent = likes;
      button.classList.remove("liked");
      button.style.color = "#ffffff";
    }
    
  });
});

// Share button
const shareButtons = document.querySelectorAll(".fa-share");

shareButtons.forEach(button => {
  
  button.addEventListener("click", async () => {
    
    if (navigator.share) {
      
      try {
        
        await navigator.share({
          title: "TiShorts",
          text: "Watch amazing short videos on TiShorts!",
          url: window.location.href
        });
        
      } catch (e) {}
      
    } else {
      
      alert("Sharing is not supported on this device.");
      
    }
    
  });
  
});

// Double tap to like
videos.forEach(video => {
  
  let lastTap = 0;
  
  video.addEventListener("touchend", () => {
    
    const now = new Date().getTime();
    
    if (now - lastTap < 300) {
      
      const heart = video.parentElement.querySelector(".fa-heart");
      
      if (!heart.classList.contains("liked")) {
        
        const count = heart.nextElementSibling;
        
        count.textContent = parseInt(count.textContent) + 1;
        
        heart.classList.add("liked");
        
        heart.style.color = "#ff2d55";
        
      }
      
    }
    
    lastTap = now;
    
  });
  
});

console.log("TiShorts Loaded Successfully!");document.getElementById("loginBtn").onclick = function() {
  window.location.href = "profile.html";
};document.getElementById("signupBtn").onclick = function() {
  window.location.href = "profile.html";
};const video = document.querySelector("video");

document.addEventListener("click", () => {
  video.muted = false;
  video.play();
}, { once: true });