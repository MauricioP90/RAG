import { SectionEntity } from "../entities/section.entity";

export interface SectionRepositoryPort {
    save(section: SectionEntity): Promise<SectionEntity>;
    saveMany(sections: SectionEntity[]): Promise<void>;
    findSimilar(embedding: number[], companyId: string, limit: number): Promise<SectionEntity[]>;
    findById(id: string): Promise<SectionEntity | null>;
    delete(id: string): Promise<void>;
}