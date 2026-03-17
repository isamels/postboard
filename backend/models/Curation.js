export class Curation {
	constructor({
		CURATIONID,
		TITLE,
		DESCRIPTION,
		TIMECREATED,
		LASTUPDATED,
		ACCOUNTID,
	}) {
		this.curationid = CURATIONID;
		this.title = TITLE;
		this.description = DESCRIPTION;
		this.timeCreated = TIMECREATED;
		this.lastUpdated = LASTUPDATED;
		this.accountId = ACCOUNTID;
	}
}
