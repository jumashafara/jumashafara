---
date: 2026-03-18
categories:
  - Motivation
authors:
  - jumashafara
featured: true
excerpt: "As a programming educator, one thing I’ve realized is that teaching code is less about syntax and more about **helping people learn how to learn**. Programming is a field where you’re constantly picking up new."
---

# How Neural Networks Learn: A Step-by-Step Guide for Beginners

**Audience:** Complete beginners | **Reading time:** ~15 minutes

---

If you have ever wondered how a computer learns to recognize images, translate languages, or recommend videos — the answer almost always involves a neural network. In this article, we will walk through exactly how a neural network learns, step by step, using a simple example and real PyTorch code. No prior machine learning experience is needed.

---

## Table of Contents

1. [What is a Neural Network?](#1-what-is-a-neural-network)
2. [The Data — What We Feed the Network](#2-the-data)
3. [Step 1 — Flatten the Input](#step-1--flatten-the-input)
4. [Step 2 — The Forward Pass](#step-2--the-forward-pass)
5. [Step 3 — Computing the Loss](#step-3--computing-the-loss)
6. [Step 4 — Backpropagation](#step-4--backpropagation)
7. [Step 5 — Updating the Weights](#step-5--updating-the-weights)
8. [Putting It All Together](#putting-it-all-together)

---

## 1. What is a Neural Network?

A neural network is a program that learns by example. Instead of writing rules by hand (e.g., "if the pixel is bright at position X, it is a cat"), we show the network thousands of examples and let it figure out the rules on its own.

It does this by adjusting a large set of numbers called **weights**. At the start, these weights are random and the network makes terrible predictions. Over time, through a process called **training**, the weights are nudged in small steps until the network gets good at its task.

The model we will use throughout this article looks like this:

```python
import torch
from torch import nn

class NeuralNetwork(nn.Module):
    def __init__(self):
        super().__init__()
        self.flatten = nn.Flatten()
        self.linear_relu_stack = nn.Sequential(
            nn.Linear(28*28, 512),
            nn.ReLU(),
            nn.Linear(512, 512),
            nn.ReLU(),
            nn.Linear(512, 10),
        )

    def forward(self, x):
        x = self.flatten(x)
        logits = self.linear_relu_stack(x)
        return logits
```

This network is designed to classify images from the **FashionMNIST** dataset — 28×28 grayscale images of clothing items across 10 categories (T-shirt, Trouser, Pullover, etc.).

To keep the numbers manageable in our walkthrough, we will use a **2×2 image** and a simplified version of the model with 4 neurons per hidden layer and 3 output classes. The concepts are identical.

---

## 2. The Data

Our toy example is a 2×2 grayscale image. Each cell is a pixel with a value between 0 (black) and 1 (white):

<table>
  <thead>
    <tr><th></th><th>Col 1</th><th>Col 2</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Row 1</strong></td><td>0.5</td><td>0.2</td></tr>
    <tr><td><strong>Row 2</strong></td><td>0.8</td><td>0.1</td></tr>
  </tbody>
</table>

The label for this image is **class 0** (e.g., T-shirt). The network does not know this yet — its job is to figure it out from the pixel values.

---

## Step 1 — Flatten the Input

A neural network cannot work with a 2D grid directly. The first thing we do is **flatten** it into a 1D list of numbers.

```python
self.flatten = nn.Flatten()
```

Our 2×2 image becomes:

$$x = [0.5,\ 0.2,\ 0.8,\ 0.1]$$

For the real FashionMNIST model, a 28×28 image becomes a vector of **784 values**. The index $i$ in our math below refers to each of these pixel positions — $i = 1$ to $4$ in our toy example, $i = 1$ to $784$ in the real model.

---

## Step 2 — The Forward Pass

The **forward pass** is the process of feeding the input through every layer of the network to produce a prediction. Let us walk through each layer.

### Layer 1 — First Linear Layer

```python
nn.Linear(4, 4)   # 4 inputs → 4 neurons
```

Each neuron computes a weighted sum of all inputs plus a bias:

$$z = \sum_{i=1}^{n} w_i x_i + b$$

Using assumed weights, neuron 1 computes:

$$z_1 = (0.1)(0.5) + (0.4)(0.2) + (0.2)(0.8) + (0.3)(0.1) + 0.1 = 0.42$$

We do this for all 4 neurons and get:

$$z = [0.42,\ 0.69,\ 0.50,\ 0.84]$$

### Layer 2 — ReLU Activation

```python
nn.ReLU()
```

ReLU is an **activation function**. It introduces non-linearity into the network, which allows it to learn complex patterns. The formula is simple:

$$\text{ReLU}(z) = \max(0,\ z)$$

Any negative value becomes 0; positive values pass through unchanged. All our values are positive so nothing changes here:

$$a = [0.42,\ 0.69,\ 0.50,\ 0.84]$$

### Layer 3 — Second Linear Layer

```python
nn.Linear(4, 4)   # 4 inputs → 4 neurons
```

Same computation as Layer 1, using a different set of weights. Output:

$$z = [0.55,\ 0.38,\ 0.71,\ 0.29]$$

### Layer 4 — ReLU Activation

Again, all values are positive so the output passes through unchanged:

$$a = [0.55,\ 0.38,\ 0.71,\ 0.29]$$

### Layer 5 — Output Layer

```python
nn.Linear(4, 3)   # 4 inputs → 3 class scores
```

The final layer maps to 3 output scores — one per class. These are called **logits** (raw, unnormalized scores):

$$\text{logits} = [1.2,\ 0.4,\ -0.3]$$

No activation is applied here. The highest logit is class 0 (score 1.2), which happens to be the correct answer — but only by chance at this point since the weights are random.

---

## Step 3 — Computing the Loss

Now we need to measure **how wrong the network was**. We do this using a **loss function**.

For classification, PyTorch uses `CrossEntropyLoss`. It first converts the logits into probabilities using **Softmax**:

$$P(\text{class } j) = \frac{e^{z_j}}{\sum_{k} e^{z_k}}$$

Applying Softmax to our logits:

$$\text{probs} = \text{softmax}([1.2,\ 0.4,\ -0.3]) = [0.63,\ 0.28,\ 0.09]$$

The network is 63% confident the image is class 0. Since the true label is class 0, the loss is:

$$\mathcal{L} = -\log(0.63) = 0.46$$

The loss is a single number. A **lower loss** means the network is more confident and correct. A **higher loss** means it is wrong or uncertain. Our goal during training is to make this number as small as possible.

```python
loss_fn = nn.CrossEntropyLoss()
loss = loss_fn(logits, y)
```

---

## Step 4 — Backpropagation

Now comes the most important part: figuring out which weights caused the error and by how much.

**Backpropagation** works backwards from the loss through every layer, computing the **gradient** of the loss with respect to each weight. The gradient tells us two things:

- **Direction** — should we increase or decrease this weight?
- **Magnitude** — by roughly how much?

Mathematically, we are computing $\frac{\partial \mathcal{L}}{\partial w}$ for every weight $w$ in the network. PyTorch handles all of this automatically with a single line:

```python
loss.backward()
```

After calling `loss.backward()`, every weight in the network has a `.grad` value attached to it — ready to be used in the next step.

---

## Step 5 — Updating the Weights

With the gradients computed, we now update every weight to reduce the loss. This is done by the **optimizer**.

The simplest optimizer is **SGD (Stochastic Gradient Descent)**:

$$w \leftarrow w - \eta \cdot \frac{\partial \mathcal{L}}{\partial w}$$

Where $\eta$ (eta) is the **learning rate** — a small number like 0.01 that controls how big each update step is.

In PyTorch:

```python
optimizer = torch.optim.SGD(model.parameters(), lr=0.01)
optimizer.step()
```

More commonly in practice, **Adam** is used instead of SGD. Adam adds momentum and adaptive learning rates on top of plain SGD, making it faster and more stable:

```python
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
```

After `optimizer.step()`, all weights have been slightly adjusted to reduce the loss. The network is now — very slightly — better at its task.

Finally, we clear the gradients so they do not accumulate into the next step:

```python
optimizer.zero_grad()
```

---

## Putting It All Together

Here is the complete training loop — the code that repeats the above five steps for every batch of data:

```python
# Setup
model = NeuralNetwork()
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)

# Training loop
for epoch in range(10):               # repeat for 10 full passes over the data
    for X, y in dataloader:           # X = batch of images, y = true labels

        # Step 2 — Forward pass
        logits = model(X)

        # Step 3 — Compute loss
        loss = loss_fn(logits, y)

        # Step 4 — Backpropagation
        loss.backward()

        # Step 5 — Update weights
        optimizer.step()
        optimizer.zero_grad()

    print(f"Epoch {epoch+1}, Loss: {loss.item():.4f}")
```

Each full pass through the dataset is called an **epoch**. After each epoch, the loss should decrease and the network should become more accurate.

---

## Summary

<table>
  <thead>
    <tr><th>Step</th><th>What happens</th><th>PyTorch code</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Flatten</strong></td><td>2D image → 1D vector</td><td><code>nn.Flatten()</code></td></tr>
    <tr><td><strong>Forward pass</strong></td><td>Input flows through all layers to produce logits</td><td><code>model(X)</code></td></tr>
    <tr><td><strong>Loss</strong></td><td>Measure how wrong the prediction was</td><td><code>loss_fn(logits, y)</code></td></tr>
    <tr><td><strong>Backprop</strong></td><td>Compute gradients of loss w.r.t. every weight</td><td><code>loss.backward()</code></td></tr>
    <tr><td><strong>Update</strong></td><td>Nudge weights to reduce the loss</td><td><code>optimizer.step()</code></td></tr>
  </tbody>
</table>

Training is just this loop — repeated thousands of times. Each repetition makes the network slightly better, until it converges on weights that produce accurate predictions.

---

*Next up: evaluating your trained model and measuring accuracy on unseen data.*
