"use client";

import { addCommentToThread } from "@/lib/actions/thread.action";
import profile from "../../../public/assets/profile.svg";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

const Comment = ({ threadId, currentUserImg, currentUserId, threadAuthor}) => {
  const pathname = usePathname();
      const router = useRouter()
/*   console.log(
    typeof threadId,
    typeof currentUserImg,
    typeof currentUserId,
    typeof pathname
  ); */

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!currentUserId){
    e.target.reset();
    router.push('/onboarding')
    return
    }
  /*   if(!onboarded){
    e.target.reset();
    router.push('/onboarding')
    return
    } */
    const comment = e.target[0].value;
    if(!comment) return;
    // console.log(e.target[0].value)
    await addCommentToThread(threadId, comment, currentUserId, pathname);

    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="chat" className="sr-only">
        Your message
      </label>
      <div className="flex items-center px-3 py-3 bg-white border-y border-y-gray-300 dark:bg-black dark:border-y-gray-800">
        <div className="inline-flex justify-center p-2 text-gray-500 rounded-full dark:text-gray-400">
          <Avatar>
              <AvatarImage asChild  src={currentUserImg || profile} alt="user_community_image">
              <img src={currentUserImg || profile} alt='user photo' className="cursor-pointer"/>
              </AvatarImage>
          </Avatar>
        </div>

        <textarea
          id="chat"
          rows="1"
          className="block mx-4 p-2.5 w-full text-sm text-gray-800 bg-white rounded-lg border border-gray-300  outline-none ring-0 shadow-none focus:shadow-none focus:outline-none border-none focus:border-none focus:ring-0 dark:bg-black dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder={`Reply to ${threadAuthor}`}
        ></textarea>
        <button
          type="submit"
          className="inline-flex justify-center p-2 text-blue-600 rounded-full cursor-pointer dark:text-blue-500 dark:hover:bg-gray-600"
        >
          <svg
            className="w-5 h-5 rotate-90"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 18 20"
          >
            <path d="m17.914 18.594-8-18a1 1 0 0 0-1.828 0l-8 18a1 1 0 0 0 1.157 1.376L8 18.281V9a1 1 0 0 1 2 0v9.281l6.758 1.689a1 1 0 0 0 1.156-1.376Z" />
          </svg>
          <span className="sr-only">Send message</span>
        </button>
      </div>
    </form>
  );
};

export default Comment;
