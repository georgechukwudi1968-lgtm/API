  async function getPost() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      console.log("Entire Object:", data);
      console.log("Title:", data.title);
      
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  }

  getPost();

