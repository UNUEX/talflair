// hooks/useAuth.js
export const useAuth = () => {
  const login = async (credentials) => {
    // логика входа
  };
  
  const logout = async () => {
    // логика выхода
  };
  
  const checkAuth = async () => {
    // проверка авторизации
  };
  
  return { login, logout, checkAuth };
};

// hooks/usePosts.js
export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  
  const fetchPosts = async () => {
    // загрузка постов
  };
  
  const createPost = async (content) => {
    // создание поста
  };
  
  return { posts, fetchPosts, createPost };
};