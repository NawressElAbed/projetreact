import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: 'FormulaireClinique'})
export class FormulaireClinique {
    @PrimaryGeneratedColumn()
    idformulaireclinique: number;

    @Column()
    nomclinique: string;

    @Column()
    adresseclinique: string;

    @Column()
    villeclinique: string;

    @Column()
    codepostalclinique: string;

    @Column()
    telephoneclinique: string;

    @Column()
    emailclinique: string;

    @Column()
    sitewebclinique: string;

}
