Algoritmo descuentoCondicional
	Escribir "Ingresa el total de la compra -sin puntos ni comas- para validar el descuento:"
	Leer total
	SI total > 0 Entonces
		SI total < 200000 Entonces
			Escribir "Lo sentimos, tu cuenta no aplica para obtener descuento"
			Escribir "Total a pagar: $" total
		FinSi
		SI total >= 200000 y total <= 500000 Entonces
			Escribir "Tienes un descuento del 10%"
			Escribir "Total a pagar: $" (total * 0.90)
		FinSi
		SI total > 500000 Entonces
			Escribir "Tienes un descuento del 15%"
			Escribir "Total a pagar: $" (total * 0.85)
		FinSi	
	SiNo
		Escribir "Valor invalido"
	FinSi

	
	

	
FinAlgoritmo
