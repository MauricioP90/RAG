export enum DocumentStatus {
    PENDING = 'PENDING',
    PROCESSED = 'PROCESSED'
}

/**
 * Entidad Documento - Corazón del Dominio
 * Sigue principios DDD: Inmutabilidad y Protección de Invariantes.
 */
export class DocumentEntity {
    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly sizeInBytes: number,
        public readonly companyId: string,
        public readonly status: DocumentStatus = DocumentStatus.PENDING,
        public readonly createdAt: Date = new Date()
    ) {
        // Un objeto de dominio siempre debe ser válido al nacer.
        this.validateWeight();
    }

    /**
     * Regla de Negocio: Límite de peso por documento.
     * @throws Error si supera los 5MB.
     */
    private validateWeight(): void {
        const MAX_WEIGHT = 5 * 1024 * 1024; // 5MB
        if (this.sizeInBytes > MAX_WEIGHT) {
            throw new Error('EL DOCUMENTO SUPERA EL PESO MÁXIMO PERMITIDO (5MB)');
        }
    }

    /**
     * Ejemplo de cambio de estado siguiendo Inmutabilidad.
     * No modificamos el objeto, devolvemos uno nuevo con el cambio.
     */
    public markAsProcessed(): DocumentEntity {
        return new DocumentEntity(
            this.id,
            this.name,
            this.sizeInBytes,
            this.companyId,
            DocumentStatus.PROCESSED,
            this.createdAt
        );
    }
}
