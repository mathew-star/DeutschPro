import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  blogPosts: {
    author: r.one.user({ from: r.blogPosts.userId, to: r.user.id, optional: false }),
    comments: r.many.comments(),
  },
  comments: {
    author: r.one.user({ from: r.comments.userId, to: r.user.id, optional: false }),
    post: r.one.blogPosts({ from: r.comments.postId, to: r.blogPosts.id, optional: false }),
  },
  vocabItems: {
    profession: r.one.professions({ from: r.vocabItems.professionId, to: r.professions.id }),
  },
  questions: {
    profession: r.one.professions({ from: r.questions.professionId, to: r.professions.id }),
  },
}));
