declare global {
    interface Window {
        supportAI: supportAI;
    }
}

interface supportAI {
    version?: string;
    enableAutoReply(): void;
}

export type empty = {}