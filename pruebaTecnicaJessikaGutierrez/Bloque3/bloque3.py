import pandas as pd

ventas = pd.read_csv("ventas.csv")
clientes = pd.read_json("clientes.json")

tabla = pd.merge(ventas, clientes, on="ID_Cliente")

resumen = tabla.groupby("Región")["Venta"].sum().reset_index()
resumen.columns = ["Región", "TotalVentas"]

print("resultado por region")
print(resumen)

resumen.to_excel("ventas_region.xlsx", index=False)

print("archivo ventas_region.xlsx listo")
