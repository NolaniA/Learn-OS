#include <stdio.h>
#include <stdlib.h>
static int global = 7;
int main(void) { int local = 42; int *heap = malloc(sizeof *heap); if (!heap) return 1; *heap = 99; printf("global=%p stack=%p heap=%p\n", (void*)&global,(void*)&local,(void*)heap); free(heap); return 0; }
