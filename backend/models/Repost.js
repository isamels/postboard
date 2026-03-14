import { Post } from "./Post.js";

export class Repost extends Post {
	constructor({
		POSTID,
		TIMEPOSTED,
		VIEWS,
		TITLE,
		ACCOUNTID,
		COMMUNITYID,
		ORIGINALPOSTID,
	}) {
		super({ POSTID, TIMEPOSTED, VIEWS, TITLE, ACCOUNTID, COMMUNITYID });
		this.originalPostId = ORIGINALPOSTID;
	}
}
