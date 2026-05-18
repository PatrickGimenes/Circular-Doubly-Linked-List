        class Node {
            constructor(value) {
                this.value = value
                this.next = null
                this.prev = null
            }
        }

        class CircularDoublyLinkedList {

            constructor() {
                this.head = null
                this.size = 0
                this.selected = null
            }

            append(value) {

                const node = new Node(value)

                if (!this.head) {

                    node.next = node
                    node.prev = node

                    this.head = node
                    this.selected = node

                } else {

                    const tail = this.head.prev

                    tail.next = node
                    node.prev = tail

                    node.next = this.head
                    this.head.prev = node
                }

                this.size++
            }

            remove(index) {

                if (index < 0 || index >= this.size) return

                let current = this.head

                for (let i = 0; i < index; i++) {
                    current = current.next
                }

                if (this.size === 1) {

                    this.head = null
                    this.selected = null

                } else {

                    current.prev.next = current.next
                    current.next.prev = current.prev

                    if (current === this.head) {
                        this.head = current.next
                    }

                    if (current === this.selected) {
                        this.selected = current.next
                    }
                }

                this.size--
            }

            get(index) {

                let current = this.head

                for (let i = 0; i < index; i++) {
                    current = current.next
                }

                return current
            }

            toArray() {

                const arr = []

                if (!this.head) return arr

                let current = this.head

                do {
                    arr.push(current)
                    current = current.next
                }
                while (current !== this.head)

                return arr
            }
        }

        const list = new CircularDoublyLinkedList()

        function insertNode() {

            const input = document.getElementById("insertInput")

            const value = input.value.trim()

            if (!value) return

            list.append(value)

            input.value = ""

            render()
        }

        function removeByIndex() {

            const input = document.getElementById("removeInput")

            const index = parseInt(input.value)

            if (isNaN(index)) return

            list.remove(index)

            input.value = ""

            render()
        }

        function selectByIndex() {

            const input = document.getElementById("selectInput")

            const index = parseInt(input.value)

            if (isNaN(index)) return

            list.selected = list.get(index)

            render()
        }

        function generateExample() {

            list.head = null
            list.size = 0

            for (let i = 10; i <= 100; i += 10) {
                list.append(i)
            }

            render()
        }

        function render() {

            const canvas = document.getElementById("canvas")
            const svg = document.getElementById("svg")

            canvas.querySelectorAll(".node").forEach(e => e.remove())

            svg.innerHTML = ""

            const nodes = list.toArray()

            if (nodes.length === 0) return

            const centerX = 450
            const centerY = 450
            const radius = 320

            const positions = []

            nodes.forEach((node, index) => {

                const angle = ((Math.PI * 2) / nodes.length) * index - Math.PI / 2

                const x = centerX + Math.cos(angle) * radius
                const y = centerY + Math.sin(angle) * radius

                positions.push({ x, y })

                const div = document.createElement("div")

                div.className = "node"

                if (node === list.selected) {
                    div.classList.add("active")
                }

                div.style.left = (x - 55) + "px"
                div.style.top = (y - 55) + "px"

                div.innerHTML = `
            <div class="index">Índice ${index}</div>
            <div class="value">${node.value}</div>
        `

                div.onclick = () => {
                    list.selected = node
                    render()
                }

                canvas.appendChild(div)
            })

            nodes.forEach((node, index) => {

                const nextIndex = (index + 1) % nodes.length

                const start = positions[index]
                const end = positions[nextIndex]

                drawArrow(
                    start.x,
                    start.y,
                    end.x,
                    end.y
                )

                drawArrow(
                    end.x,
                    end.y,
                    start.x,
                    start.y,
                    true
                )
            })

            updateInfo()
        }

        function drawArrow(x1, y1, x2, y2, reverse = false) {

            const svg = document.getElementById("svg")

            const line = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "path"
            )

            const dx = x2 - x1
            const dy = y2 - y1

            const mx = (x1 + x2) / 2
            const my = (y1 + y2) / 2

            const curve = reverse ? -60 : 60

            const nx = -dy
            const ny = dx

            const len = Math.sqrt(nx * nx + ny * ny)

            const cx = mx + (nx / len) * curve
            const cy = my + (ny / len) * curve

            line.setAttribute(
                "d",
                `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
            )

            line.setAttribute("fill", "none")
            line.setAttribute("stroke", "#3b82f6")
            line.setAttribute("stroke-width", "3")

            svg.appendChild(line)
        }

        function updateInfo() {

            if (!list.selected) return

            document.getElementById("prevValue")
                .innerText = list.selected.prev.value

            document.getElementById("currentValue")
                .innerText = list.selected.value

            document.getElementById("nextValue")
                .innerText = list.selected.next.value
        }

        function clearList() {

            list.head = null
            list.size = 0
            list.selected = null

            document.getElementById("prevValue").innerText = "-"
            document.getElementById("currentValue").innerText = "-"
            document.getElementById("nextValue").innerText = "-"

            render()
        }

        generateExample()