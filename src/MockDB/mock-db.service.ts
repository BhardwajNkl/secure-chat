export class MockDBService{
    private usersMap:Map<string, string> = new Map();

    public async addUser(secureChatNumber: string, password: string): Promise<void>{
        this.usersMap.set(secureChatNumber, password);
    }

    public async getUsers(): Promise<Array<string>>{
        return Array.from(this.usersMap.keys());
    }

    public async checkIfUserExists(secureChatNumber: string): Promise<boolean>{
        if(this.usersMap.get(secureChatNumber)) return true;
        return false;
    }
}