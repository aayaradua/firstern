import { createContext, useContext, useState, useEffect } from "react";
import { fetchBookmarks, addBookmark, removeBookmark } from "../api/Bookmark";
import { axiosInstance } from "../api/axiosInstance";



const BookmarkContext = createContext();

export const useBookmarks = () => useContext(BookmarkContext);

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  const fetchBookmarks = async () => {
    try {
      const res = await axiosInstance.get("/users/fetch-bookmarks");
      const clean = (res.data?.data || []).filter(Boolean);
      setBookmarks(clean);
    } catch (err) {
      console.error("Failed to fetch bookmarks:", err);
    }
  };

  const addBookmark = async (opportunityId) => {
    try {
      await axiosInstance.post(`/users/add-bookmark/${opportunityId}`);
      setBookmarks(prev => [...prev, { _id: opportunityId }]);
    } catch (err) {
      console.error("Add bookmark failed:", err);
    }
  };

  const removeBookmark = async (opportunityId) => {
    try {
      await axiosInstance.delete(`/users/remove-bookmark/${opportunityId}`);
      setBookmarks(prev => prev.filter(b => b._id !== opportunityId));
    } catch (err) {
      console.error("Remove bookmark failed:", err);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};
