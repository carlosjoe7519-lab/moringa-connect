export function feedUIComponent(feed){
    return `<div class="feed rounded-lg shadow max-w-md bg-white" id="${feed.id}">
      <div class="flex items-center px-3 py-2 gap-3">
        <i class="bi bi-person-circle text-4xl"></i>
        <div>
          <span>${feed.user.name}</span><br />
          <small class="text-sm">${feed.user.tag}</small>
        </div>
      </div>
      <p class="p-2">${feed.content}</p>
      <img src="${feed.image}" class="width-full">
      <div class="p-2 flex gap-5 justify-content items-center border-t border-gray-300">
        <button data-feedid="${feed.id}" class="like-button" class="hover:bg-blue-600 hover:text-white">
          <i class="bi bi-hand-thumbs-up"></i> 
          <span class="num-likes">${feed.likes}</span>
        </button>
        <button class="hover:bg-gray-300">
          <i class="bi bi-chat-right-text"></i> 4k</button>
      </div>
      <div class="comments px-3 flex flex-col gap-3 mb-3">
        ${feed.comments.map(c => `
          <div class="py-1 flex gap-3 text-sm">
            <i class="bi bi-person-circle text-3xl"></i>
            <div>
              <strong>${c.user}</strong>
              <p>${c.message}</p>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="px-3 pb-3 flex gap-2">
        <input type="text" class="comment-input border rounded px-2 flex-1" data-feedid="${feed.id}" placeholder="Write a comment..." />
        <button class="add-comment-btn bg-blue-200 px-3 rounded" data-feedid="${feed.id}">Post</button>
      </div>
    </div>`
};