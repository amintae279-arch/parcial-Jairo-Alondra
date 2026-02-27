class VentaApp extends HTMLElement {
    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.innerHTML = `
            <div class="contenedor">
                <h2><i class="fas fa-file-invoice-dollar" style="margin-right: 10px; color: var(--accent-color);"></i>Detalle de Venta</h2>
                <form id="ventaForm">
                    <div class="form-group">
                        <label for="producto">Producto</label>
                        <div class="input-with-icon">
                            <input type="text" id="producto" placeholder="Ej: Laptop Gamer, Monitor 4K..." autocomplete="off">
                            <i class="fas fa-tag"></i>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="categoria">Categoría</label>
                        <select id="categoria">
                            <option value="">Seleccione categoría</option>
                            <option value="Alimentos">🍎 Alimentos</option>
                            <option value="Bebidas">🥤 Bebidas</option>
                            <option value="Limpieza">🧼 Limpieza</option>
                            <option value="Electrónica">💻 Electrónica</option>
                            <option value="Hogar">🏠 Hogar</option>
                            <option value="Otros">📦 Otros</option>
                        </select>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                        <div class="form-group">
                            <label for="cantidad">Cantidad</label>
                            <div class="input-with-icon">
                                <input type="number" id="cantidad" placeholder="0" min="1">
                                <i class="fas fa-layer-group"></i>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="precio">Precio Unitario</label>
                            <div class="input-with-icon">
                                <input type="number" id="precio" placeholder="0.00" step="0.01" min="0.01">
                                <i class="fas fa-dollar-sign"></i>
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit">
                        <i class="fas fa-calculator" style="margin-right: 10px;"></i>
                        Calcular Total
                    </button>
                    
                    <div class="error" id="error"></div>
                    
                    <div class="resultado" id="resultado">
                        <div style="font-weight: 700; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-check-circle"></i> Venta Calculada Exitosamente
                        </div>
                        <div id="resumenTexto"></div>
                        <div class="total-badge">
                            <span style="font-size: 0.8rem; text-transform: uppercase; opacity: 0.9; letter-spacing: 1px;">Importe Total</span>
                            <span id="totalMonto"></span>
                        </div>
                    </div>
                </form>
            </div>
        `;
    }

    setupEventListeners() {
        const form = this.querySelector("#ventaForm");
        form.addEventListener("submit", (e) => this.calcular(e));

        // Efectos visuales en los inputs
        const inputs = this.querySelectorAll("input, select");
        inputs.forEach(input => {
            input.addEventListener("input", () => {
                this.querySelector("#error").textContent = "";
            });
            
            input.addEventListener("focus", () => {
                const icon = input.parentElement.querySelector("i");
                if (icon) icon.style.color = "var(--accent-color)";
            });
            
            input.addEventListener("blur", () => {
                const icon = input.parentElement.querySelector("i");
                if (icon) icon.style.color = "var(--text-muted)";
            });
        });
    }

    calcular(e) {
        e.preventDefault();
        
        const producto = this.querySelector("#producto").value.trim();
        const categoria = this.querySelector("#categoria").value;
        const cantidad = parseFloat(this.querySelector("#cantidad").value);
        const precio = parseFloat(this.querySelector("#precio").value);
        
        const errorDiv = this.querySelector("#error");
        const resultadoDiv = this.querySelector("#resultado");
        const resumenTexto = this.querySelector("#resumenTexto");
        const totalMonto = this.querySelector("#totalMonto");

       
        errorDiv.textContent = "";
        resultadoDiv.classList.remove("visible");

      
        if (!producto || !categoria || isNaN(cantidad) || isNaN(precio)) {
            errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Todos los campos son obligatorios.';
            return;
        }

        if (cantidad <= 0 || precio <= 0) {
            errorDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Valores deben ser mayores a cero.';
            return;
        }

     
        const total = cantidad * precio;

      
        setTimeout(() => {
            resumenTexto.innerHTML = `Has registrado la venta de <strong>${producto}</strong> en la categoría <strong>${categoria}</strong>. Se han procesado ${cantidad} unidades.`;
            totalMonto.textContent = `$${total.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            
            resultadoDiv.classList.add("visible");
            
           
            if (window.navigator.vibrate) window.navigator.vibrate(50);
        }, 100);
    }
}

if (!customElements.get("venta-app")) {
    customElements.define("venta-app", VentaApp);
}
