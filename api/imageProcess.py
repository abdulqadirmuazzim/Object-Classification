from PIL import Image
import numpy as np
from tensorflow import keras


model = keras.models.load_model("cifar10_cnn_model.keras")
labels = [
    "airplane",
    "automobile",
    "bird",
    "cat",
    "deer",
    "dog",
    "frog",
    "horse",
    "ship",
    "truck",
]


def predict_image(image):
    # open the picture using PIL
    pic = Image.open(image)
    # resize it to the right size
    pic = pic.resize((32, 32))
    # convert to numpy array
    image = np.array(pic)
    # reshape it
    image = image.reshape(1, 32, 32, 3)
    print(image.shape)
    # normalize the image
    image = image / 255.0
    prediction = model.predict(image)

    index = np.argmax(prediction)

    print(index, labels[index])
    return {
        "index": f"{index}",
        "label": f"{labels[index]}",
        "probability": f"{prediction[0][index]}",
    }
