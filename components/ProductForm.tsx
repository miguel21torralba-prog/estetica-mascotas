"use client";
// components/ProductForm.tsx
import type { Accesorio } from "@/data/info";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { SyntheticEvent } from "react";

interface Props {
  product?: Partial<Accesorio>;
}

/**
 * Formulario para agregar/editar un accesorio
 */
export function ProductForm({ product }: Props) {
  const router = useRouter();

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const cover = String(data.cover ?? "").trim();

    const body = {
      name: String(data.name).trim(),
      description: String(data.description).trim(),
      brand: String(data.brand).trim(),
      cover: cover || null,
      images: cover ? [cover] : null,
      price: Number(data.price),
      currency: "MXN",
      stock: Number(data.stock),
      rating: Number(data.rating),
    };

    // Si tiene id se edita (PUT); si no, se crea (POST)
    const url = product?.id ? `/api/products/${product.id}` : "/api/products";
    const method = product?.id ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message ?? "No se pudo guardar el producto");
        }
        alert("Producto guardado");
        router.push("/dashboard/products");
        router.refresh();
      })
      .catch((error) => {
        console.log(error);
        alert(`Error al guardar el producto: ${error.message}`);
      });
  }

  return (
    <Form className="flex w-96 flex-col gap-4" onSubmit={handleSubmit}>
      <TextField
        isRequired
        name="name"
        type="text"
        defaultValue={product?.name}
        validate={(value) =>
          value.trim().length < 3 ? "Nombre con al menos 3 caracteres" : null
        }
      >
        <Label>Nombre</Label>
        <Input placeholder="Pelota de goma" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="description"
        type="text"
        defaultValue={product?.description}
        validate={(value) =>
          value.trim().length < 8 ? "Descripción con al menos 8 caracteres" : null
        }
      >
        <Label>Descripción</Label>
        <Input placeholder="Pelota resistente para jugar" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="brand"
        type="text"
        defaultValue={product?.brand}
        validate={(value) =>
          value.trim().length < 2 ? "Marca con al menos 2 caracteres" : null
        }
      >
        <Label>Marca</Label>
        <Input placeholder="PetPlay" />
        <FieldError />
      </TextField>

      <TextField
        name="cover"
        type="url"
        defaultValue={product?.cover ?? ""}
        validate={(value) =>
          value && !/^https?:\/\/.+/.test(value)
            ? "Ingresa una URL válida (http o https)"
            : null
        }
      >
        <Label>Imagen (URL, opcional)</Label>
        <Input placeholder="https://..." />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="price"
        inputMode="decimal"
        defaultValue={product?.price?.toString()}
        validate={(value) =>
          Number.isNaN(Number(value)) || Number(value) <= 0
            ? "Precio mayor a 0, solo números"
            : null
        }
      >
        <Label>Precio (MXN)</Label>
        <Input placeholder="89.90" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="stock"
        inputMode="numeric"
        defaultValue={product?.stock?.toString()}
        validate={(value) =>
          !/^[0-9]+$/.test(value) ? "Número entero, sin letras" : null
        }
      >
        <Label>Stock</Label>
        <Input placeholder="10" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="rating"
        inputMode="decimal"
        defaultValue={product?.rating?.toString()}
        validate={(value) =>
          Number.isNaN(Number(value)) || Number(value) < 0 || Number(value) > 5
            ? "Puntuación entre 0 y 5"
            : null
        }
      >
        <Label>Rating</Label>
        <Input placeholder="4.5" />
        <FieldError />
      </TextField>

      <div className="flex gap-2">
        <Button type="submit">{product?.id ? "Guardar cambios" : "Agregar"}</Button>
        <Button type="reset" variant="secondary">
          Cancelar
        </Button>
      </div>
    </Form>
  );
}