// Fat interface: forces every worker to implement methods they may not need
export interface Worker {
    work(): void;
    eat(): void;
    sleep(): void;
};
