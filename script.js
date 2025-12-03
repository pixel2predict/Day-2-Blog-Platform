// Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        excerpt: "Learn the basics of HTML, CSS, and JavaScript to start your journey in web development.",
        content: "<p>Web development is an exciting field that allows you to create interactive and dynamic websites. In this post, we'll explore the fundamental technologies that power the web: HTML, CSS, and JavaScript.</p><p>HTML (HyperText Markup Language) provides the structure of a webpage. It defines elements like headings, paragraphs, images, and links.</p><p>CSS (Cascading Style Sheets) controls the presentation and layout of HTML elements. With CSS, you can change colors, fonts, spacing, and create responsive designs.</p><p>JavaScript adds interactivity to web pages. It allows you to respond to user actions, manipulate content, and communicate with servers.</p><p>Together, these three technologies form the foundation of modern web development. Whether you're building a simple blog or a complex web application, understanding these basics is essential.</p>",
        author: "Andrew Faith",
        date: "June 15, 2025",
        category: "Web Development",
        image: "https://via.placeholder.com/600x400/3498db/ffffff?text=Web+Development"
    },
    {
        id: 2,
        title: "The Future of Artificial Intelligence",
        excerpt: "Exploring how AI is transforming industries and what to expect in the coming years.",
        content: "<p>Artificial Intelligence (AI) is no longer a concept from science fiction—it's a reality that's transforming industries across the globe. From healthcare to finance, AI technologies are revolutionizing how we work and live.</p><p>Machine learning, a subset of AI, enables computers to learn from data without being explicitly programmed. This technology powers recommendation systems, voice assistants, and autonomous vehicles.</p><p>In healthcare, AI algorithms can analyze medical images with remarkable accuracy, helping doctors detect diseases earlier. In finance, AI systems can detect fraudulent transactions in real-time, protecting consumers and businesses.</p><p>As AI continues to evolve, we can expect even more profound changes in the coming years. However, it's crucial to address ethical considerations and ensure that AI benefits all of humanity.</p>",
        author: "John Doe",
        date: "June 10, 2025",
        category: "Technology",
        image: "https://via.placeholder.com/600x400/2ecc71/ffffff?text=AI+Future"
    },
    {
        id: 3,
        title: "Sustainable Living: Small Changes, Big Impact",
        excerpt: "Practical tips for reducing your environmental footprint and living more sustainably.",
        content: "<p>Sustainable living is about making conscious choices that reduce our environmental impact. While the challenges facing our planet can seem overwhelming, small changes in our daily lives can collectively make a significant difference.</p><p>One of the most effective ways to reduce your carbon footprint is to minimize energy consumption. Simple actions like turning off lights when not in use, using energy-efficient appliances, and adjusting your thermostat can save both energy and money.</p><p>Reducing waste is another crucial aspect of sustainable living. Consider adopting practices like composting food scraps, using reusable bags and containers, and avoiding single-use plastics.</p><p>Sustainable transportation options, such as walking, biking, or using public transit when possible, can significantly reduce your environmental impact. When you do need to drive, carpooling and maintaining proper tire pressure can improve fuel efficiency.</p><p>Remember, sustainability is a journey, not a destination. Every small step counts, and collectively, our actions can create a healthier planet for future generations.</p>",
        author: "Sarah Johnson",
        date: "June 5, 2025",
        category: "Lifestyle",
        image: "https://via.placeholder.com/600x400/e74c3c/ffffff?text=Sustainable+Living"
    },
    {
        id: 4,
        title: "Mastering JavaScript: Tips and Tricks",
        excerpt: "Advanced JavaScript techniques to improve your coding skills and productivity.",
        content: "<p>JavaScript is a versatile and powerful programming language that continues to evolve. Whether you're a beginner or an experienced developer, there's always more to learn about this dynamic language.</p><p>One of the most useful features in modern JavaScript is destructuring assignment. This syntax allows you to extract values from arrays or properties from objects into distinct variables, making your code cleaner and more readable.</p><p>Another powerful concept is closures. A closure is a function that has access to variables in its outer scope, even after the outer function has returned. Understanding closures is essential for mastering JavaScript.</p><p>Async/await syntax has revolutionized how we handle asynchronous operations in JavaScript. This feature makes asynchronous code look and behave more like synchronous code, improving readability and maintainability.</p><p>Finally, don't underestimate the importance of understanding the 'this' keyword in JavaScript. Its value depends on how a function is called, and mastering this concept will help you avoid common pitfalls.</p>",
        author: "Mike Chen",
        date: "May 28, 2025",
        category: "Programming",
        image: "https://via.placeholder.com/600x400/f39c12/ffffff?text=JavaScript+Tips"
    }
];

// Function to display blog posts on the homepage
function displayBlogPosts() {
    const postsContainer = document.getElementById('posts-container');
    
    if (!postsContainer) return; // Exit if we're not on the homepage
    
    // Create a grid container for posts
    const postsGrid = document.createElement('div');
    postsGrid.className = 'posts-grid';
    
    // Add each post to the grid
    blogPosts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        
        postCard.innerHTML = `
            <div class="post-image" style="background-image: url('${post.image}')"></div>
            <div class="post-content">
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span>${post.date}</span>
                    <span>${post.category}</span>
                </div>
                <a href="post.html?id=${post.id}" class="read-more">Read More</a>
            </div>
        `;
        
        postsGrid.appendChild(postCard);
    });
    
    postsContainer.appendChild(postsGrid);
}

// Function to display a single blog post
function displaySinglePost() {
    // Check if we're on a post page
    if (!window.location.pathname.includes('post.html')) return;
    
    // Get the post ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const postId = parseInt(urlParams.get('id'));
    
    // Find the post with matching ID
    const post = blogPosts.find(p => p.id === postId);
    
    if (!post) {
        document.body.innerHTML = '<h1>Post not found</h1><a href="index.html">Back to Home</a>';
        return;
    }
    
    // Update the page title
    document.title = `${post.title} | MyBlog`;
    
    // Create the post page structure
    document.body.innerHTML = `
        <header>
            <div class="container">
                <h1 class="logo">Pixel 2 Predict - Blog</h1>
                <nav>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>

        <main class="container">
            <a href="index.html" class="back-to-home">← Back to Home</a>
            
            <article>
                <div class="post-header">
                    <h1 class="post-title-large">${post.title}</h1>
                    <div class="post-meta-large">
                        <span>By ${post.author}</span>
                        <span>${post.date}</span>
                        <span>${post.category}</span>
                    </div>
                </div>
                
                <div class="post-image" style="background-image: url('${post.image}'); height: 400px; margin-bottom: 30px;"></div>
                
                <div class="post-content-full">
                    ${post.content}
                </div>
            </article>
        </main>

        <footer>
            <div class="container">
                <p>&copy; 2023 Pixel 2 Predict - Blog. All rights reserved.</p>
            </div>
        </footer>
    `;
}

// Initialize the blog
document.addEventListener('DOMContentLoaded', function() {
    displayBlogPosts();
    displaySinglePost();
});