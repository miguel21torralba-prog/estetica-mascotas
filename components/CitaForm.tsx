"use client";
// components/CitaForm.tsx
import type { Cita } from "@/data/citas";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { SyntheticEvent } from "react";

interface Props {
    cita: Partial<Cita> & { type: "corte" | "bano" };
}

/**
 * Formulario para agendar/editar una cita
 */
export function CitaForm({ cita }: Props) {
    const router = useRouter();
    const hoy = new Date().toISOString().slice(0, 10);

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const citaData = Object.fromEntries(formData);

        // Si la cita tiene id se edita (PUT); si no, se crea (POST)
        const url = cita.id ? `/api/citas/${cita.id}` : "/api/citas";
        const method = cita.id ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...citaData, type: cita.type }),
        })
            .then(async (response) => {
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message ?? "No se pudo guardar la cita");
                }
                alert("Cita guardada");
                router.push(cita.id ? "/dashboard/citas" : "/");
            })
            .catch((error) => {
                console.log(error);
                alert(`Error al guardar la cita: ${error.message}`);
            });
    }

    return (
        <Form className="flex w-96 flex-col gap-4" onSubmit={handleSubmit}>
            <TextField
                isRequired
                name="owner_name"
                type="text"
                defaultValue={cita?.owner_name}
                validate={(value) =>
                    value.trim().length < 3 ? "Nombre con al menos 3 caracteres" : null
                }
            >
                <Label>Nombre del dueño</Label>
                <Input placeholder="Ana López" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="phone"
                type="tel"
                inputMode="numeric"
                defaultValue={cita?.phone}
                validate={(value) =>
                    !/^[0-9]{10}$/.test(value) ? "Teléfono de 10 dígitos, sin espacios" : null
                }
            >
                <Label>Teléfono</Label>
                <Input placeholder="2221234567" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="pet_name"
                type="text"
                defaultValue={cita?.pet_name}
                validate={(value) =>
                    value.trim().length < 2 ? "Nombre con al menos 2 caracteres" : null
                }
            >
                <Label>Nombre de la mascota</Label>
                <Input placeholder="Max" />
                <FieldError />
            </TextField>

            <label className="flex flex-col gap-1 text-sm">
                Tipo de mascota
                <select
                    name="pet_type"
                    required
                    defaultValue={cita?.pet_type ?? ""}
                    className="w-full rounded-xl border border-default-300 bg-background px-3 py-2"
                >
                    <option value="" disabled>
                        Selecciona
                    </option>
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                </select>
            </label>

            <TextField
                isRequired
                name="date"
                type="date"
                defaultValue={cita?.date}
                validate={(value) =>
                    !cita.id && value < hoy ? "La fecha no puede estar en el pasado" : null
                }
            >
                <Label>Fecha</Label>
                <Input />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="time"
                type="time"
                defaultValue={cita?.time}
            >
                <Label>Hora</Label>
                <Input />
                <FieldError />
            </TextField>

            <label className="flex flex-col gap-1 text-sm">
                Notas (opcional)
                <textarea
                    name="notes"
                    rows={4}
                    placeholder="Ejemplo: corte corto, la mascota es nerviosa"
                    defaultValue={cita?.notes ?? ""}
                    className="w-full rounded-xl border border-default-300 bg-transparent px-3 py-2"
                />
            </label>

            <div className="flex gap-2">
                <Button type="submit">{cita.id ? "Guardar cambios" : "Agendar cita"}</Button>
                <Button type="reset" variant="secondary">
                    Cancelar
                </Button>
            </div>
        </Form>
    );
}