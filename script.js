// Sample video data
const videos = [
  {
    id: 1,
    title: "Learn Web Development in 2 Hours",
    channel: "Code Masters",
    views: "250K views",
    date: "2 days ago",
    icon: "🎓",
    thumb: "thumb-1"
  },
  {
    id: 2,
    title: "Amazing JavaScript Tricks You Didn't Know",
    channel: "JavaScript Pro",
    views: "180K views",
    date: "1 week ago",
    icon: "⚡",
    thumb: "thumb-2"
  },
  {
    id: 3,
    title: "Building a Real-World React App",
    channel: "Dev Channel",
    views: "420K views",
    date: "3 days ago",
    icon: "⚛️",
    thumb: "thumb-3"
  },
  {
    id: 4,
    title: "CSS Grid Tutorial for Beginners",
    channel: "Web Basics",
    views: "95K views",
    date: "1 week ago",
    icon: "🎨",
    thumb: "thumb-4"
  },
  {
    id: 5,
    title: "Node.js Backend Development Guide",
    channel: "Backend Masters",
    views: "310K views",
    date: "5 days ago",
    icon: "🚀",
    thumb: "thumb-5"
  },
  {
    id: 6,
    title: "Mobile App Development with React Native",
    channel: "Mobile Dev",
    views: "275K views",
    date: "2 weeks ago",
    icon: "📱",
    thumb: "thumb-6"
  }
];

// Function to render videos
function renderVideos(videosToRender = videos) {
  const grid = document.getElementById('videosGrid');
  grid.innerHTML = '';

  videosToRender.forEach(video => {
    const videoCard = document.createElement('div');
    videoCard.className = 'video-card';
    videoCard.innerHTML = `
      <div class="video-thumbnail ${video.thumb}">
        ${video.icon}
        <div class="play-button">▶</div>
      </div>
      <div class="video-info">
        <div class="video-title">${video.title}</div>
        <div class="video-channel">${video.channel}</div>
        <div class="video-meta">${video.views} • ${video.date}</div>
      </div>
    `;

    videoCard.addEventListener('click', () => {
      alert(`Playing: ${video.title}\n\nChannel: ${video.channel}`);
    });

    grid.appendChild(videoCard);
  });
}

// Search functionality
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  function performSearch() {
    const query = searchInput.value.toLowerCase();
    if (query.trim() === '') {
      renderVideos(videos);
      return;
    }

    const filtered = videos.filter(video =>
      video.title.toLowerCase().includes(query) ||
      video.channel.toLowerCase().includes(query)
    );

    renderVideos(filtered);
  }

  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderVideos();
  setupSearch();
  console.log('Website Working - MyTube Platform Loaded!');
});