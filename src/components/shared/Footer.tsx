export default function Footer() {
    return (
        <footer className="bg-background border-t py-12 px-6">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">ProctorAI</h3>
                    <p className="text-muted-foreground text-sm">
                        Secure, scalable, and intelligent online exam proctoring for
                        educational institutions and corporate training.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Features</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>Webcam Monitoring</li>
                        <li>Face Detection</li>
                        <li>Screen Sharing</li>
                        <li>Exam Analytics</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>Documentation</li>
                        <li>API Reference</li>
                        <li>Blog</li>
                        <li>Support</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Connect</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>Contact Us</li>
                        <li>LinkedIn</li>
                        <li>Twitter</li>
                        <li>GitHub</li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} ProctorAI. All rights reserved.
            </div>
        </footer>
    );
}
