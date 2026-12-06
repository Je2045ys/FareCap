export function Footer() {
    return(
        <footer className="flex items-center justify-center py-8 border-t bg-black text-center text-sm text-primary-foreground">
            <p>&copy; {new Date().getFullYear()} FareCap. All rights reserved</p>
        </footer>
    )
}