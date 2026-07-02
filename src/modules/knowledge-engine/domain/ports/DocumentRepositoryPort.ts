import { DocumentEntity } from "../entities/document.entity";

export interface DocumentRepositoryPort {
    save(document: DocumentEntity): Promise<DocumentEntity>;
    findById(id: string): Promise<DocumentEntity | null>;
    findByCompanyId(companyId: string): Promise<DocumentEntity[]>;
    delete(id: string): Promise<void>;
}
