export type MediaItem = {
  src: string;
  type: "image" | "video";
  altUk: string;
  altEn: string;
  /** Постер (перший кадр відео) — показується до відтворення в усіх браузерах. */
  poster?: string;
};

export const storyMedia: MediaItem[] = [
  { src: "/media/story/Ігор.jpg", type: "image", altUk: "Ігор Соколовський, організатор проєкту «Мирний воїн»", altEn: "Igor Sokolovskyi, founder of the Peaceful Warrior project" },
  { src: "/media/story/Ігор2.jpg", type: "image", altUk: "Ігор Соколовський під час тренування", altEn: "Igor Sokolovskyi during a training session" },
  { src: "/media/story/igor2.jpg", type: "image", altUk: "Ігор Соколовський з вихованцями на змаганнях з греко-римської боротьби, 2011 рік", altEn: "Igor Sokolovskyi with his students at a Greco-Roman wrestling competition, 2011" },
  { src: "/media/story/igor3.jpg", type: "image", altUk: "Ігор Соколовський із медаллю та банером «За все слава Богу» після змагань", altEn: "Igor Sokolovskyi with a medal and a banner reading “Glory to God for everything” after a competition" },
  { src: "/media/story/igor4.jpg", type: "image", altUk: "Ігор Соколовський допомагає двом хлопцям відпрацьовувати прийом на піску", altEn: "Igor Sokolovskyi helping two boys practise a wrestling hold on sand" },
  { src: "/media/story/igor5.jpg", type: "image", altUk: "Ігор Соколовський звертається до групи спортсменів на березі річки", altEn: "Igor Sokolovskyi speaking to a group of athletes on a riverbank" },
  { src: "/media/story/igor6.jpg", type: "image", altUk: "Ігор Соколовський на рингу з банером «За все слава Богу»", altEn: "Igor Sokolovskyi in the ring holding a banner reading “Glory to God for everything”" },
  { src: "/media/story/igor7.jpg", type: "image", altUk: "Ігор Соколовський з командою на фініші забігу Race Nation", altEn: "Igor Sokolovskyi with his team at the Race Nation finish line" },
];

export const mediaByDirection: Record<"military" | "youth" | "children", MediaItem[]> = {
  military: [
    { src: "/media/military/військові 1.jpg", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/військові 2.jpg", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/військові 3.jpg", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/військові 4.jpg", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/військові 5.png", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/військові 6.jpg", type: "image", altUk: "Матеріал про напрям для військових та ветеранів", altEn: "Material from the military personnel and veterans program" },
    { src: "/media/military/відео військові 1.MOV", type: "video", poster: "/media/military/posters/відео військові 1.jpg", altUk: "Відео напряму для військових та ветеранів", altEn: "Video from the military personnel and veterans program" },
    { src: "/media/military/відео військові 2.MOV", type: "video", poster: "/media/military/posters/відео військові 2.jpg", altUk: "Відео напряму для військових та ветеранів", altEn: "Video from the military personnel and veterans program" },
  ],
  youth: [
    { src: "/media/youth/молодь 2.jpg", type: "image", altUk: "Матеріал напряму для молоді", altEn: "Material from the youth program" },
    { src: "/media/youth/молодь 3.jpg", type: "image", altUk: "Матеріал напряму для молоді", altEn: "Material from the youth program" },
    { src: "/media/youth/молодь 4.jpg", type: "image", altUk: "Матеріал напряму для молоді", altEn: "Material from the youth program" },
    { src: "/media/youth/молодь 5.jpg", type: "image", altUk: "Матеріал напряму для молоді", altEn: "Material from the youth program" },
    { src: "/media/youth/молодь 6.jpg", type: "image", altUk: "Матеріал напряму для молоді", altEn: "Material from the youth program" },
    { src: "/media/youth/відео молодь 1.mp4", type: "video", poster: "/media/youth/posters/відео молодь 1.jpg", altUk: "Відео напряму для молоді", altEn: "Video from the youth program" },
    { src: "/media/youth/відео молодь 2.MOV", type: "video", poster: "/media/youth/posters/відео молодь 2.jpg", altUk: "Відео напряму для молоді", altEn: "Video from the youth program" },
    { src: "/media/youth/відео молодь 3.MOV", type: "video", poster: "/media/youth/posters/відео молодь 3.jpg", altUk: "Відео напряму для молоді", altEn: "Video from the youth program" },
  ],
  children: [
    { src: "/media/children/діти 1.jpg", type: "image", altUk: "Матеріал дитячого напряму", altEn: "Material from the children program" },
    { src: "/media/children/діти 2.jpg", type: "image", altUk: "Матеріал дитячого напряму", altEn: "Material from the children program" },
    { src: "/media/children/діти 3.jpg", type: "image", altUk: "Матеріал дитячого напряму", altEn: "Material from the children program" },
    { src: "/media/children/діти 4.jpg", type: "image", altUk: "Матеріал дитячого напряму", altEn: "Material from the children program" },
    { src: "/media/children/діти 5.jpg", type: "image", altUk: "Матеріал дитячого напряму", altEn: "Material from the children program" },
    { src: "/media/children/відео діти 1.MP4", type: "video", poster: "/media/children/posters/відео діти 1.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 2.mp4", type: "video", poster: "/media/children/posters/відео діти 2.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 3.mp4", type: "video", poster: "/media/children/posters/відео діти 3.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 4.MOV", type: "video", poster: "/media/children/posters/відео діти 4.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 5.mp4", type: "video", poster: "/media/children/posters/відео діти 5.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 6.mp4", type: "video", poster: "/media/children/posters/відео діти 6.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
    { src: "/media/children/відео діти 7.MOV", type: "video", poster: "/media/children/posters/відео діти 7.jpg", altUk: "Відео дитячого напряму", altEn: "Video from the children program" },
  ],
};
