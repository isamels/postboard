export class SelectionComponent {
    constructor(logic) {
        if (!logic) {
            this.logic = null;
        } else {
            const upper = logic.toUpperCase();
            if (upper !== "AND" && upper !== "OR") 
                throw new Error("Logic must be either AND or OR");
            this.logic = upper; // AND? OR?
        }
    }
}

// Leaf 
export class SelectionRule extends SelectionComponent{
    constructor(column, value, logic, validMColumns, validSColumns) {
        super(logic);
        const upper = column.toUpperCase()
        if (!validMColumns.includes(upper) && !validSColumns.includes(upper))
            throw new Error("invalid columns to select");
        this.column = upper;

        if (validMColumns.includes(upper)) {
            if (value === null || value === "" || isNaN(value))
                throw new Error("type mismatch - value must be a number");
            this.value = Number(value);
        } else {
            this.value = String(value);
        }
    }

    toSql(indexObj, bindParams) {
        const paramName = `v${indexObj.count++}`;
        bindParams[paramName] = this.value;
        const prefix = this.logic ? `${this.logic} ` : "";
        return `${prefix}${this.column} = :${paramName}`;
    }
}

// Composite
export class SelectionQuery extends SelectionComponent{
    constructor(logic) {
        super(logic);
        this.children = [];
    }

    add(component) {
        this.children.push(component);
    }

    toSql(indexObj, bindParams) {
        if (this.children.length === 0) return "";
        
        const sqlRules = this.children.map(child => child.toSql(indexObj, bindParams));
        // const sqlRules = this.children.map((child, i) => {
        //     const sql = child.toSql(indexObj, bindParams);
        //     return i === 0 ? sql.replace(/^(AND|OR)\s+/, "") : sql;
        // });
        const prefix = this.logic ? `${this.logic} ` : "";
        return `${prefix}(${sqlRules.join(" ")})`;
    }
}