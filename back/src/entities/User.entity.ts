import {Column, Entity, PrimaryColumn, PrimaryGeneratedColumn, OneToOne, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToMany} from 'typeorm';
import {Credential} from './credential.entity';
import { Appointment } from './appointment.entity';

@Entity({
    name: 'users'
})

export class User {

    // @PrimaryColumn() indica una columna primaria
    // @PrimaryGeneratedColumn() indica una columna primaria autoincremental
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: "varchar" , length: 100, nullable: false})
    name: string

    @Column({type: "varchar" , length: 100, nullable: false, unique: true})
    email: string

    @Column({type: "date", nullable: false})
    birthdate: Date

    @Column({type: "integer", nullable: false, unique: true})
    nDni: number

    @OneToOne(() => Credential, {cascade: true})
    @JoinColumn()
    credentials: Credential

    @OneToMany(() => Appointment, appointment => appointment.user)
    appointments: Appointment[]

    @CreateDateColumn()
    createdAt?: Date
    
    @UpdateDateColumn()
    updatedAt?: Date
}

