import cv2
import numpy as np
from pyzbar.pyzbar import decode

def start_barcode_scanner():
    # Inicializar la cámara
    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        print("Error: No se pudo acceder a la cámara.")
        return

    print("Escáner de códigos de barras iniciado. Presiona 'q' para salir.")

    while True:
        ret, frame = cap.read()
        if not ret:
            print("Error: No se pudo capturar el cuadro de la cámara.")
            break

        # Decodificar códigos de barras/QR en el cuadro
        barcodes = decode(frame)
        for barcode in barcodes:
            barcode_data = barcode.data.decode('utf-8')
            barcode_type = barcode.type

            # Dibujar un rectángulo alrededor del código detectado
            points = barcode.polygon
            if len(points) == 4:
                pts = [(point.x, point.y) for point in points]
                cv2.polylines(frame, [np.array(pts, dtype=np.int32)], isClosed=True, color=(0, 255, 0), thickness=2)

            # Mostrar datos del código
            cv2.putText(frame, f"{barcode_data} ({barcode_type})", (barcode.rect.left, barcode.rect.top - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
            print(f"Código detectado: {barcode_data} ({barcode_type})")

        # Mostrar el cuadro en una ventana
        cv2.imshow('Escáner de Códigos de Barras', frame)

        # Salir si se presiona 'q'
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Liberar recursos
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    start_barcode_scanner()
