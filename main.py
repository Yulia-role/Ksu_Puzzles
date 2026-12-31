from PIL import Image
import os

def split_image(image_path, output_folder, grid_size=7):
    os.makedirs(output_folder, exist_ok=True)
    img = Image.open(image_path).convert("RGB")
    w, h = img.size

    # Обрезаем до ровного квадрата по центру, чтобы кусочки не сплющило
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    img = img.crop((left, top, left + side, top + side))

    tile_size = side // grid_size
    index = 0

    for row in range(grid_size):
        for col in range(grid_size):
            box = (
                col * tile_size,
                row * tile_size,
                (col + 1) * tile_size,
                (row + 1) * tile_size,
            )
            tile = img.crop(box)
            tile.save(os.path.join(output_folder, f"{index}.jpg"), quality=95)
            index += 1

    print(f"Готово: {index} кусочков (7x7) сохранено в {output_folder}")

# Укажите названия ваших 3 исходных файлов
split_image("images/puzzle1.jpg", "images/puzzle1", grid_size=7)
split_image("images/puzzle2.jpg", "images/puzzle2", grid_size=7)
split_image("images/puzzle3.jpg", "images/puzzle3", grid_size=7)