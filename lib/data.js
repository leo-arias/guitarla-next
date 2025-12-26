export async function getGuitarras() {
    try {
        const respuesta = await fetch(
            `${process.env.API_URL}/guitarras?populate=imagen`,
            {
                next: { revalidate: 60 } // Revalida cada 60 segundos
            }
        );
        
        if (!respuesta.ok) {
            throw new Error(`Error al obtener guitarras: ${respuesta.status}`);
        }
        
        const { data } = await respuesta.json();
        return data;
    } catch (error) {
        console.error('Error en getGuitarras:', error);
        return [];
    }
}

export async function getGuitarra(url) {
    try {
        const respuesta = await fetch(
            `${process.env.API_URL}/guitarras?filters[url][$eq]=${url}&populate=imagen`,
            {
                next: { revalidate: 60 } // Revalida cada 60 segundos
            }
        );
        
        if (!respuesta.ok) {
            throw new Error(`Error al obtener guitarra: ${respuesta.status}`);
        }
        
        const { data } = await respuesta.json();
        return data[0];
    } catch (error) {
        console.error('Error en getGuitarra:', error);
        return null;
    }
}

export async function getBlogs() {
    try {
        const respuesta = await fetch(
            `${process.env.API_URL}/posts?populate=imagen`,
            {
                next: { revalidate: 60 } // Revalida cada 60 segundos
            }
        );
        
        if (!respuesta.ok) {
            throw new Error(`Error al obtener posts: ${respuesta.status}`);
        }
        
        const { data } = await respuesta.json();
        return data;
    } catch (error) {
        console.error('Error en getBlogs:', error);
        return [];
    }
}

export async function getBlog(url) {
    try {
        const respuesta = await fetch(
            `${process.env.API_URL}/posts?filters[url][$eq]=${url}&populate=imagen`,
            {
                next: { revalidate: 60 } // Revalida cada 60 segundos
            }
        );
        
        if (!respuesta.ok) {
            throw new Error(`Error al obtener post: ${respuesta.status}`);
        }
        
        const { data } = await respuesta.json();
        return data[0];
    } catch (error) {
        console.error('Error en getBlog:', error);
        return null;
    }
}

export async function getCurso() {
    try {
        const respuesta = await fetch(
            `${process.env.API_URL}/curso?populate=imagen`,
            {
                next: { revalidate: 60 } // Revalida cada 60 segundos
            }
        );
        
        if (!respuesta.ok) {
            throw new Error(`Error al obtener curso: ${respuesta.status}`);
        }
        
        const { data } = await respuesta.json();
        return data;
    } catch (error) {
        console.error('Error en getCurso:', error);
        return null;
    }
}