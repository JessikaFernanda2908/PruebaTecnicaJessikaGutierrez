SELECT e.nombre, a.nombre AS area, DATEDIFF(c.fecha_fin,c.fecha_inicio) AS dias
FROM contratos c
INNER JOIN empleados e ON c.id_empleado = e.id_empleado
INNER JOIN areas a ON e.id_area = a.id_area;


SELECT a.nombre AS area, ROUND(AVG(e.salario),2) AS salario_prom
FROM empleados e
JOIN areas a ON e.id_area = a.id_area
GROUP BY a.nombre;

SELECT e.id_empleado, e.nombre, a.nombre AS area
FROM empleados e
LEFT JOIN contratos c ON e.id_empleado = c.id_empleado
JOIN areas a ON e.id_area = a.id_area
WHERE c.id_contrato IS NULL OR c.fecha_fin < CURDATE();


UPDATE empleados
SET salario = salario * 1.08;
