const content = document.getElementById('content');
const form = document.getElementById('form');

const renderCars = (cars = []) => {
    content.innerHTML = '';

    return cars.forEach((car) => {
        const div = document.createElement('div');
        div.style.border = "1px solid #ccc";
        div.style.margin = "10px 0";
        div.style.padding = "10px";
        
        div.innerHTML = (`
            <h2>${car.title ?? 'Не указано'}</h2>
            <span>цена: ${car.price ?? 0}$</span>
            <b>${car.color ?? 'дефолтный'}</b>
            <p>${car.description ?? '-'}</p>
            <button onclick="deleteCar('${car.id}')" style="color: white; background-color: red; border: none; padding: 5px 10px; cursor: pointer; margin-top: 10px;">
                Удалить
            </button>
        `);
        content.append(div);
    });
};

const getCars = async () => {
    try {
        const res = await fetch('http://localhost:8000/cars');
        const response = await res.json();
        renderCars(response);
    } catch (err) {
        console.error(err);
    }
};

const postCar = async (e) => {
    e.preventDefault();

    const title = document.getElementById('form-title').value;
    const description = document.getElementById('form-description').value;
    const price = document.getElementById('form-price').value;
    const color = document.getElementById('form-color').value;

    try{
        const res = await fetch('http://localhost:8000/cars', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description,
                price,
                color
            })
        });
        const response = await res.json();
        getCars(); 
        form.reset(); 
    }catch(err){
        console.error(err);
    }
};

const deleteCar = async (id) => {
    const confirmDelete = confirm("Хотите удалить?");
    if (!confirmDelete) return;

    try {
        await fetch(`http://localhost:8000/cars/${id}`, {
            method: "DELETE"
        });
        getCars(); 
    } catch (err) {
        console.error(err);
    }
};

form.addEventListener('submit', postCar);
getCars();