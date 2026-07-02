

export class SectionEntity {
    constructor(
        public readonly id: string,
        public readonly content: string,
        public readonly pageNumber: number,
        public readonly documentId: string,
        public readonly embedding: number[] | null = null,
        public readonly createdAt: Date = new Date()
    ) {
        if (pageNumber < 1) {
            throw new Error('El número de página debe ser mayor o igual a 1');
        }
        if (!content || content.trim().length === 0) {
            throw new Error('El contenido no puede estar vacío');
        }
    }

    public addEmbedding(embedding: number[]): SectionEntity {
        return new SectionEntity(
            this.id,
            this.content,
            this.pageNumber,
            this.documentId,
            embedding,
            this.createdAt
        );
    }
}
