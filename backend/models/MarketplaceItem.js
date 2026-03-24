export class MarketplaceItem {
	constructor({
		ITEMID,
		TITLE,
		DESCRIPTION,
		ISSELLING,
		TIMELISTED,
		PRICE,
		ACCOUNTID,
		KEYBOARDID,
	}) {
		this.itemId = ITEMID;
		this.title = TITLE;
		this.description = DESCRIPTION;
		this.isSelling = ISSELLING;
		this.timeListed = TIMELISTED;
		this.price = PRICE;
		this.accountId = ACCOUNTID;
		this.keyboardId = KEYBOARDID;
	}
}
